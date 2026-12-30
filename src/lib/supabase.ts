/**
 * Minimal Supabase client for the browser using the REST (PostgREST) and Auth
 * endpoints directly. Keeping it dependency-free avoids pulling the full SDK
 * into the initial bundle — the forms and dashboard only need four operations.
 *
 * The anon key is public by design; Row Level Security in `supabase/schema.sql`
 * is what keeps requests private and only lets the authenticated team read and
 * update them. Never put a service-role key in a `VITE_*` variable.
 */

export type AuthUser = {
  id: string
  email: string
}

export type AuthSession = {
  accessToken: string
  refreshToken: string
  expiresAt: number
  user: AuthUser
}

export class SupabaseError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'SupabaseError'
    this.status = status
  }
}

export class AuthError extends Error {
  constructor(message = 'Authentication required') {
    super(message)
    this.name = 'AuthError'
  }
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
type FetchLike = typeof fetch

export type SupabaseClientOptions = {
  url: string
  anonKey: string
  fetchImpl?: FetchLike
  /** Pass null to disable persistence (useful in tests or SSR). */
  storage?: StorageLike | null
  now?: () => number
}

type RestOptions = {
  method?: 'GET' | 'POST' | 'PATCH'
  body?: unknown
  auth?: boolean
  prefer?: string
}

type AuthResponse = {
  access_token?: unknown
  refresh_token?: unknown
  expires_in?: unknown
  user?: { id?: unknown; email?: unknown }
}

const SESSION_KEY = 'sealsi-supabase-session'
const TOKEN_REFRESH_MARGIN_MS = 60_000

function defaultStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function parseStoredSession(raw: string | null): AuthSession | null {
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return null
    if (
      typeof parsed.accessToken !== 'string' ||
      typeof parsed.refreshToken !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      !Number.isFinite(parsed.expiresAt) ||
      !isRecord(parsed.user) ||
      typeof parsed.user.id !== 'string' ||
      typeof parsed.user.email !== 'string'
    ) {
      return null
    }
    return {
      accessToken: parsed.accessToken,
      refreshToken: parsed.refreshToken,
      expiresAt: parsed.expiresAt,
      user: { id: parsed.user.id, email: parsed.user.email },
    }
  } catch {
    return null
  }
}

async function readErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const text = await response.text()
    if (!text) return fallback
    const data: unknown = JSON.parse(text)
    if (isRecord(data)) {
      const message = data.msg ?? data.error_description ?? data.error ?? data.message
      if (typeof message === 'string' && message.trim()) return message
    }
  } catch {
    // Ignore malformed error bodies; use the provided fallback.
  }
  return fallback
}

export function createSupabaseClient(options: SupabaseClientOptions) {
  const baseUrl = options.url.trim().replace(/\/+$/, '')
  const anonKey = options.anonKey.trim()
  const enabled = Boolean(baseUrl && anonKey)
  const storage = options.storage === undefined ? defaultStorage() : options.storage
  const now = options.now ?? (() => Date.now())

  function doFetch(input: string, init: RequestInit): Promise<Response> {
    const fetcher: FetchLike = options.fetchImpl ?? fetch
    return fetcher(input, init)
  }

  function readSession(): AuthSession | null {
    if (!storage) return null
    try {
      const raw = storage.getItem(SESSION_KEY)
      const session = parseStoredSession(raw)
      if (raw && !session) storage.removeItem(SESSION_KEY)
      return session
    } catch {
      return null
    }
  }

  function writeSession(session: AuthSession): void {
    if (!storage) return
    try {
      storage.setItem(SESSION_KEY, JSON.stringify(session))
    } catch {
      // Private mode or quota: the in-memory session in React still works for
      // this tab until reload.
    }
  }

  function clearSession(): void {
    if (!storage) return
    try {
      storage.removeItem(SESSION_KEY)
    } catch {
      // Nothing else to clear.
    }
  }

  function parseAuthResponse(data: AuthResponse, fallbackUser?: AuthUser): AuthSession {
    const accessToken = typeof data.access_token === 'string' ? data.access_token : ''
    const refreshToken = typeof data.refresh_token === 'string' ? data.refresh_token : ''
    const expiresIn =
      typeof data.expires_in === 'number' && Number.isFinite(data.expires_in)
        ? data.expires_in
        : 3600
    const user: AuthUser = {
      id:
        typeof data.user?.id === 'string'
          ? data.user.id
          : (fallbackUser?.id ?? ''),
      email:
        typeof data.user?.email === 'string'
          ? data.user.email
          : (fallbackUser?.email ?? ''),
    }
    if (!accessToken || !refreshToken) {
      throw new SupabaseError('Invalid authentication response', 500)
    }
    return {
      accessToken,
      refreshToken,
      expiresAt: now() + Math.max(0, expiresIn) * 1000,
      user,
    }
  }

  async function authRequest(path: string, body: unknown): Promise<AuthResponse> {
    if (!enabled) throw new SupabaseError('Supabase is not configured', 500)
    let response: Response
    try {
      response = await doFetch(`${baseUrl}/auth/v1/${path}`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
          apikey: anonKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })
    } catch {
      throw new SupabaseError('Network request failed', 0)
    }
    if (!response.ok) {
      throw new SupabaseError(
        await readErrorMessage(response, `HTTP ${response.status}`),
        response.status,
      )
    }
    try {
      return (await response.json()) as AuthResponse
    } catch {
      throw new SupabaseError('Invalid authentication response', 500)
    }
  }

  async function signIn(email: string, password: string): Promise<AuthSession> {
    const data = await authRequest('token?grant_type=password', {
      email: email.trim(),
      password,
    })
    const session = parseAuthResponse(data)
    writeSession(session)
    return session
  }

  async function refreshWithToken(current: AuthSession): Promise<AuthSession> {
    const data = await authRequest('token?grant_type=refresh_token', {
      refresh_token: current.refreshToken,
    })
    const session = parseAuthResponse(data, current.user)
    writeSession(session)
    return session
  }

  async function getSession(): Promise<AuthSession | null> {
    if (!enabled) return null
    const current = readSession()
    if (!current) return null
    if (current.expiresAt - TOKEN_REFRESH_MARGIN_MS > now()) return current
    try {
      return await refreshWithToken(current)
    } catch {
      clearSession()
      return null
    }
  }

  async function signOut(): Promise<void> {
    const current = readSession()
    clearSession()
    if (!current || !enabled) return
    try {
      await doFetch(`${baseUrl}/auth/v1/logout`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${current.accessToken}`,
        },
      })
    } catch {
      // Local session is already cleared; a failed server logout is harmless.
    }
  }

  async function request(path: string, init: RestOptions = {}): Promise<Response> {
    if (!enabled) throw new SupabaseError('Supabase is not configured', 500)
    const method = init.method ?? 'GET'

    const send = async (token: string): Promise<Response> => {
      const headers: Record<string, string> = {
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
      }
      if (init.body !== undefined) headers['Content-Type'] = 'application/json'
      if (init.prefer) headers.Prefer = init.prefer
      try {
        return await doFetch(`${baseUrl}/rest/v1/${path}`, {
          method,
          cache: 'no-store',
          headers,
          body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
        })
      } catch {
        throw new SupabaseError('Network request failed', 0)
      }
    }

    if (!init.auth) {
      const response = await send(anonKey)
      if (!response.ok) {
        throw new SupabaseError(
          await readErrorMessage(response, `HTTP ${response.status}`),
          response.status,
        )
      }
      return response
    }

    let session = await getSession()
    if (!session) throw new AuthError()
    let response = await send(session.accessToken)
    if (response.status === 401) {
      const current = readSession()
      if (!current) throw new AuthError()
      try {
        session = await refreshWithToken(current)
      } catch {
        clearSession()
        throw new AuthError()
      }
      response = await send(session.accessToken)
    }
    if (!response.ok) {
      throw new SupabaseError(
        await readErrorMessage(response, `HTTP ${response.status}`),
        response.status,
      )
    }
    return response
  }

  return {
    enabled,
    readSession,
    clearSession,
    signIn,
    signOut,
    getSession,
    request,
  }
}

// `import.meta.env` exists in the Vite client bundle and tests, but not when
// the module is evaluated by the Node-based build-time prerenderer.
const env =
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {}

export const SUPABASE_URL = (env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '')
export const SUPABASE_ANON_KEY = (env.VITE_SUPABASE_ANON_KEY ?? '').trim()

/** Shared browser client. Disabled when the two VITE_ variables are unset. */
export const supabase = createSupabaseClient({
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
})

export const isSupabaseConfigured = supabase.enabled
