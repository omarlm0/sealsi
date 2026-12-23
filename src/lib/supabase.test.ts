import { describe, expect, it, vi } from 'vitest'
import {
  AuthError,
  SupabaseError,
  createSupabaseClient,
} from './supabase'

const URL = 'https://demo.supabase.co'
const ANON_KEY = 'anon-key'
const SESSION_KEY = 'sealsi-supabase-session'

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    },
    removeItem: (key: string) => {
      data.delete(key)
    },
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function readBody(init?: RequestInit): Record<string, unknown> {
  return JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>
}

function readHeaders(init?: RequestInit): Record<string, string> {
  return (init?.headers ?? {}) as Record<string, string>
}

type FetchMock = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>

function authPayload(access = 'access-1', refresh = 'refresh-1') {
  return {
    access_token: access,
    refresh_token: refresh,
    expires_in: 3600,
    user: { id: 'user-1', email: 'boss@example.com' },
  }
}

describe('supabase client', () => {
  it('signs in and persists the session', async () => {
    const storage = memoryStorage()
    const fetchMock = vi.fn<FetchMock>(
      async (_input: RequestInfo | URL, _init?: RequestInit) =>
        jsonResponse(authPayload()),
    )
    const client = createSupabaseClient({
      url: `${URL}/`,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage,
      now: () => 1_700_000_000_000,
    })

    const session = await client.signIn(' boss@example.com ', 'secret-pass')

    expect(session).toEqual({
      accessToken: 'access-1',
      refreshToken: 'refresh-1',
      expiresAt: 1_700_003_600_000,
      user: { id: 'user-1', email: 'boss@example.com' },
    })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe(`${URL}/auth/v1/token?grant_type=password`)
    expect(init?.method).toBe('POST')
    expect(readHeaders(init)).toMatchObject({ apikey: ANON_KEY })
    expect(readBody(init)).toEqual({
      email: 'boss@example.com',
      password: 'secret-pass',
    })
    expect(client.readSession()).toEqual(session)
    expect(JSON.parse(storage.data.get(SESSION_KEY)!)).toEqual(session)
  })

  it('refreshes an expired token and keeps the user identity', async () => {
    let clock = 1_700_000_000_000
    const storage = memoryStorage()
    const fetchMock = vi.fn<FetchMock>(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url.includes('grant_type=refresh_token')) {
        return jsonResponse({
          access_token: 'access-2',
          refresh_token: 'refresh-2',
          expires_in: 3600,
        })
      }
      return jsonResponse(authPayload())
    })
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage,
      now: () => clock,
    })

    await client.signIn('boss@example.com', 'secret-pass')
    clock += 3_600_000

    const refreshed = await client.getSession()
    expect(refreshed?.accessToken).toBe('access-2')
    expect(refreshed?.refreshToken).toBe('refresh-2')
    expect(refreshed?.user).toEqual({ id: 'user-1', email: 'boss@example.com' })

    const [url, init] = fetchMock.mock.calls[1]
    expect(url).toBe(`${URL}/auth/v1/token?grant_type=refresh_token`)
    expect(readBody(init)).toEqual({ refresh_token: 'refresh-1' })
    expect(client.readSession()?.accessToken).toBe('access-2')
  })

  it('clears the session when a refresh fails', async () => {
    const storage = memoryStorage()
    let clock = 1_700_000_000_000
    const fetchMock = vi.fn<FetchMock>(async (input: RequestInfo | URL) => {
      if (String(input).includes('grant_type=refresh_token')) {
        return jsonResponse({ error_description: 'Invalid Refresh Token' }, 400)
      }
      return jsonResponse(authPayload())
    })
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage,
      now: () => clock,
    })

    await client.signIn('boss@example.com', 'secret-pass')
    clock += 4_000_000

    expect(await client.getSession()).toBeNull()
    expect(client.readSession()).toBeNull()
    expect(storage.data.has(SESSION_KEY)).toBe(false)
  })

  it('signs out locally and notifies the server', async () => {
    const storage = memoryStorage()
    const fetchMock = vi.fn<FetchMock>(async (input: RequestInfo | URL) => {
      if (String(input).includes('/auth/v1/logout')) {
        return new Response(null, { status: 204 })
      }
      return jsonResponse(authPayload())
    })
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage,
    })

    await client.signIn('boss@example.com', 'secret-pass')
    await client.signOut()

    expect(client.readSession()).toBeNull()
    const [url, init] = fetchMock.mock.calls[1]
    expect(url).toBe(`${URL}/auth/v1/logout`)
    expect(readHeaders(init).Authorization).toBe('Bearer access-1')
  })

  it('inserts publicly with the anon key and sends JSON', async () => {
    const fetchMock = vi.fn<FetchMock>(async () => new Response(null, { status: 201 }))
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: null,
    })

    const payload = { reference: 'SLS-1', kind: 'order', details: { name: 'Amina' } }
    await client.request('requests', {
      method: 'POST',
      body: payload,
      prefer: 'return=minimal',
    })

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe(`${URL}/rest/v1/requests`)
    expect(init?.method).toBe('POST')
    expect(readHeaders(init)).toMatchObject({
      apikey: ANON_KEY,
      Authorization: `Bearer ${ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    })
    expect(readBody(init)).toEqual(payload)
  })

  it('uses the user token for authenticated reads and retries after a 401 refresh', async () => {
    const storage = memoryStorage()
    let restCalls = 0
    const fetchMock = vi.fn<FetchMock>(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url.includes('grant_type=password')) return jsonResponse(authPayload())
      if (url.includes('grant_type=refresh_token')) {
        return jsonResponse(authPayload('access-2', 'refresh-2'))
      }
      restCalls += 1
      if (restCalls === 1) return jsonResponse({ message: 'JWT expired' }, 401)
      return jsonResponse([])
    })
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage,
    })

    await client.signIn('boss@example.com', 'secret-pass')
    await client.request('requests?select=*', { auth: true })

    const restCallsInit = fetchMock.mock.calls.filter(([input]) =>
      String(input).includes('/rest/v1/'),
    )
    expect(restCallsInit).toHaveLength(2)
    expect(readHeaders(restCallsInit[0][1]).Authorization).toBe('Bearer access-1')
    expect(readHeaders(restCallsInit[1][1]).Authorization).toBe('Bearer access-2')
    expect(client.readSession()?.accessToken).toBe('access-2')
  })

  it('requires a session for authenticated requests', async () => {
    const fetchMock = vi.fn<FetchMock>()
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: memoryStorage(),
    })

    await expect(client.request('requests?select=*', { auth: true })).rejects.toBeInstanceOf(
      AuthError,
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('throws a SupabaseError with the API message and status', async () => {
    const fetchMock = vi.fn<FetchMock>(async () =>
      jsonResponse({ message: 'permission denied for table requests' }, 403),
    )
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: null,
    })

    await expect(client.request('requests')).rejects.toMatchObject({
      name: 'SupabaseError',
      status: 403,
      message: 'permission denied for table requests',
    })
    await expect(client.request('requests')).rejects.toBeInstanceOf(SupabaseError)
  })

  it('reports disabled clients and does not call fetch', async () => {
    const fetchMock = vi.fn<FetchMock>()
    const client = createSupabaseClient({
      url: '',
      anonKey: '',
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: null,
    })

    expect(client.enabled).toBe(false)
    await expect(client.signIn('boss@example.com', 'secret')).rejects.toBeInstanceOf(
      SupabaseError,
    )
    await expect(client.request('requests')).rejects.toBeInstanceOf(SupabaseError)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
