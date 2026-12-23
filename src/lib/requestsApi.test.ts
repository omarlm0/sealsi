import { describe, expect, it, vi } from 'vitest'
import type { InfoRequestDetails, RequestDetails } from '../config/business'
import {
  buildRequestInsert,
  fetchRemoteRequests,
  mapRequestRow,
  submitInfoRequest,
  submitOrderRequest,
  updateRemoteRequest,
} from './requestsApi'
import { createSupabaseClient } from './supabase'

const URL = 'https://demo.supabase.co'
const ANON_KEY = 'anon-key'
const SESSION_KEY = 'sealsi-supabase-session'

const ORDER: RequestDetails = {
  reference: 'SLS-ORDER-1',
  createdAt: '2026-12-23T10:00:00.000Z',
  product: 'Oceanic Scent 5 L',
  cartons: 2,
  bottles: 8,
  litres: 40,
  type: 'Professionnel',
  name: 'Amina Test',
  company: 'Ã‰picerie du Port',
  phone: '+212 730 804 136',
  address: '12 rue des Dunes',
  city: 'Casablanca',
  email: 'amina@example.com',
  message: 'Livrer le matin',
}

const INFO: InfoRequestDetails = {
  reference: 'SLS-INFO-1',
  createdAt: '2026-12-23T11:00:00.000Z',
  audience: 'reseller',
  company: 'Ã‰picerie du Port',
  name: 'Amina Test',
  email: 'amina@example.com',
  phone: '+212 730 804 136',
  address: '12 rue des Dunes',
  city: 'Casablanca',
}

function sessionStorage() {
  const data = new Map<string, string>()
  data.set(
    SESSION_KEY,
    JSON.stringify({
      accessToken: 'access-1',
      refreshToken: 'refresh-1',
      expiresAt: Date.now() + 3_600_000,
      user: { id: 'user-1', email: 'boss@example.com' },
    }),
  )
  return {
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

type FetchMock = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>

function readBody(init?: RequestInit): Record<string, unknown> {
  return JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>
}

describe('requests API', () => {
  it('builds insert payloads for orders and information requests', () => {
    expect(buildRequestInsert('order', ORDER)).toEqual({
      reference: 'SLS-ORDER-1',
      kind: 'order',
      created_at: '2026-12-23T10:00:00.000Z',
      status: 'new',
      note: '',
      details: ORDER,
    })
    expect(buildRequestInsert('info', INFO)).toMatchObject({
      reference: 'SLS-INFO-1',
      kind: 'info',
      status: 'new',
      note: '',
      details: INFO,
    })
  })

  it('maps valid Supabase rows and rejects malformed ones', () => {
    expect(
      mapRequestRow({
        reference: 'SLS-ORDER-1',
        kind: 'order',
        created_at: '2026-12-23T10:00:00.000Z',
        status: 'confirmed',
        note: 'RappelÃ©',
        details: ORDER,
      }),
    ).toEqual({
      kind: 'order',
      reference: 'SLS-ORDER-1',
      createdAt: '2026-12-23T10:00:00.000Z',
      status: 'confirmed',
      note: 'RappelÃ©',
      details: ORDER,
    })

    expect(
      mapRequestRow({
        reference: 'SLS-INFO-1',
        kind: 'info',
        created_at: '2026-12-23T11:00:00.000Z',
        status: 'unknown',
        note: null,
        details: INFO,
      }),
    ).toMatchObject({ kind: 'info', status: 'new', note: '' })

    expect(mapRequestRow(null)).toBeNull()
    expect(mapRequestRow({ reference: 'X', kind: 'other', created_at: 'x', details: {} })).toBeNull()
    expect(mapRequestRow({ reference: 'X', kind: 'order', created_at: 'x', details: [] })).toBeNull()
  })

  it('submits orders and info requests to the shared table', async () => {
    const fetchMock = vi.fn<FetchMock>(async () => new Response(null, { status: 201 }))
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: null,
    })

    expect(await submitOrderRequest(ORDER, client)).toBe('remote')
    expect(await submitInfoRequest(INFO, client)).toBe('remote')

    expect(fetchMock).toHaveBeenCalledTimes(2)
    const [firstUrl, firstInit] = fetchMock.mock.calls[0]
    expect(firstUrl).toBe(`${URL}/rest/v1/requests`)
    expect(firstInit?.method).toBe('POST')
    expect(readBody(firstInit)).toMatchObject({
      reference: 'SLS-ORDER-1',
      kind: 'order',
      status: 'new',
      note: '',
    })
    const [secondUrl, secondInit] = fetchMock.mock.calls[1]
    expect(secondUrl).toBe(`${URL}/rest/v1/requests`)
    expect(readBody(secondInit)).toMatchObject({
      reference: 'SLS-INFO-1',
      kind: 'info',
    })
  })

  it('fetches and maps dashboard requests with the user session', async () => {
    const fetchMock = vi.fn<FetchMock>(async () =>
      jsonResponse([
        {
          reference: 'SLS-ORDER-1',
          kind: 'order',
          created_at: '2026-12-23T10:00:00.000Z',
          status: 'new',
          note: '',
          details: ORDER,
        },
        { reference: 'BROKEN' },
        {
          reference: 'SLS-INFO-1',
          kind: 'info',
          created_at: '2026-12-23T11:00:00.000Z',
          status: 'confirmed',
          note: 'OK',
          details: INFO,
        },
      ]),
    )
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: sessionStorage(),
    })

    const requests = await fetchRemoteRequests(client)

    expect(requests.map((request) => request.reference)).toEqual([
      'SLS-ORDER-1',
      'SLS-INFO-1',
    ])
    expect(requests[1]).toMatchObject({ kind: 'info', status: 'confirmed', note: 'OK' })
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe(
      `${URL}/rest/v1/requests?select=reference,kind,created_at,status,note,details&order=created_at.desc`,
    )
    expect((init?.headers as Record<string, string>).Authorization).toBe('Bearer access-1')
  })

  it('updates status or notes and skips empty patches', async () => {
    const fetchMock = vi.fn<FetchMock>(async () => new Response(null, { status: 204 }))
    const client = createSupabaseClient({
      url: URL,
      anonKey: ANON_KEY,
      fetchImpl: fetchMock as unknown as typeof fetch,
      storage: sessionStorage(),
    })

    await updateRemoteRequest(
      'SLS-ORDER-1',
      { status: 'confirmed', note: 'Accord tÃ©lÃ©phonique' },
      client,
    )

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe(`${URL}/rest/v1/requests?reference=eq.SLS-ORDER-1`)
    expect(init?.method).toBe('PATCH')
    expect((init?.headers as Record<string, string>).Prefer).toBe('return=minimal')
    expect(readBody(init)).toEqual({
      status: 'confirmed',
      note: 'Accord tÃ©lÃ©phonique',
    })

    await updateRemoteRequest('SLS-ORDER-1', {}, client)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
