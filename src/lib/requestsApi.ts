import type { InfoRequestDetails, RequestDetails } from '../config/business'
import type { RequestStatus, StoredRequest } from './requestStore'
import { saveInfoRequest, saveOrderRequest } from './requestStore'
import { supabase, SupabaseError } from './supabase'

/**
 * Request submission and dashboard reads.
 *
 * - Supabase configured: writes to the shared `requests` table. Public visitors
 *   only have INSERT permission; dashboard reads/updates use the signed-in
 *   employer session and are checked by Row Level Security.
 * - Not configured: falls back to the browser-only `requestStore` prototype.
 */

const SELECT_COLUMNS = 'reference,kind,created_at,status,note,details'
const STATUSES: readonly RequestStatus[] = ['new', 'confirmed', 'cancelled']

type RequestsClient = typeof supabase
type RequestKind = 'order' | 'info'

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

export function buildRequestInsert(
  kind: RequestKind,
  details: RequestDetails | InfoRequestDetails,
) {
  return {
    reference: details.reference,
    kind,
    created_at: details.createdAt,
    status: 'new' as const,
    note: '',
    details,
  }
}

/** Validates a Supabase row before it reaches the dashboard UI. */
export function mapRequestRow(row: unknown): StoredRequest | null {
  if (!isRecord(row)) return null
  if (typeof row.reference !== 'string' || !row.reference.trim()) return null
  if (row.kind !== 'order' && row.kind !== 'info') return null
  if (typeof row.created_at !== 'string' || !row.created_at) return null
  if (!isRecord(row.details)) return null

  const status =
    typeof row.status === 'string' && (STATUSES as readonly string[]).includes(row.status)
      ? (row.status as RequestStatus)
      : 'new'
  const note = typeof row.note === 'string' ? row.note : ''
  const base = {
    reference: row.reference,
    createdAt: row.created_at,
    status,
    note,
  }

  if (row.kind === 'order') {
    return {
      ...base,
      kind: 'order',
      details: row.details as unknown as RequestDetails,
    }
  }
  return {
    ...base,
    kind: 'info',
    details: row.details as unknown as InfoRequestDetails,
  }
}

export async function submitOrderRequest(
  details: RequestDetails,
  client: RequestsClient = supabase,
): Promise<'remote' | 'local'> {
  if (!client.enabled) {
    saveOrderRequest(details)
    return 'local'
  }
  await client.request('requests', {
    method: 'POST',
    body: buildRequestInsert('order', details),
    prefer: 'return=minimal',
  })
  return 'remote'
}

export async function submitInfoRequest(
  details: InfoRequestDetails,
  client: RequestsClient = supabase,
): Promise<'remote' | 'local'> {
  if (!client.enabled) {
    saveInfoRequest(details)
    return 'local'
  }
  await client.request('requests', {
    method: 'POST',
    body: buildRequestInsert('info', details),
    prefer: 'return=minimal',
  })
  return 'remote'
}

export async function fetchRemoteRequests(
  client: RequestsClient = supabase,
): Promise<StoredRequest[]> {
  const response = await client.request(
    `requests?select=${SELECT_COLUMNS}&order=created_at.desc`,
    { auth: true },
  )
  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new SupabaseError('Invalid requests response', 500)
  }
  if (!Array.isArray(data)) {
    throw new SupabaseError('Invalid requests response', 500)
  }
  return data
    .map(mapRequestRow)
    .filter((request): request is StoredRequest => request !== null)
}

export async function updateRemoteRequest(
  reference: string,
  patch: Partial<Pick<StoredRequest, 'status' | 'note'>>,
  client: RequestsClient = supabase,
): Promise<void> {
  const body: Record<string, string> = {}
  if (patch.status !== undefined) body.status = patch.status
  if (patch.note !== undefined) body.note = patch.note
  if (Object.keys(body).length === 0) return

  await client.request(`requests?reference=eq.${encodeURIComponent(reference)}`, {
    method: 'PATCH',
    body,
    prefer: 'return=minimal',
    auth: true,
  })
}
