import { useSyncExternalStore } from 'react'
import type { InfoRequestDetails, RequestDetails } from '../config/business'

/**
 * Browser-local request store used as the fallback when Supabase is not
 * configured. With `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set, the
 * forms and dashboard use the shared Supabase table instead.
 */

export type RequestStatus = 'new' | 'confirmed' | 'cancelled'

type StoredBase = {
  reference: string
  createdAt: string
  status: RequestStatus
  note: string
}

export type StoredOrderRequest = StoredBase & {
  kind: 'order'
  details: RequestDetails
}

export type StoredInfoRequest = StoredBase & {
  kind: 'info'
  details: InfoRequestDetails
}

export type StoredRequest = StoredOrderRequest | StoredInfoRequest

const STORAGE_KEY = 'sealsi-requests'
const CHANGE_EVENT = 'sealsi:requests-change'
const EMPTY: StoredRequest[] = []

let cachedRaw: string | null = null
let cachedRequests: StoredRequest[] = EMPTY
let memoryOnly = false

function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

function sortRequests(requests: StoredRequest[]): StoredRequest[] {
  return [...requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function readRequests(): StoredRequest[] {
  if (!isBrowser()) return EMPTY
  if (memoryOnly) return cachedRequests

  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    memoryOnly = true
    return cachedRequests
  }
  if (raw === cachedRaw) return cachedRequests

  cachedRaw = raw
  if (!raw) {
    cachedRequests = EMPTY
    return cachedRequests
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      cachedRequests = EMPTY
      return cachedRequests
    }
    cachedRequests = sortRequests(
      parsed.filter(
        (item): item is StoredRequest =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as StoredRequest).reference === 'string' &&
          typeof (item as StoredRequest).createdAt === 'string' &&
          ((item as StoredRequest).kind === 'order' || (item as StoredRequest).kind === 'info'),
      ),
    )
  } catch {
    cachedRequests = EMPTY
  }
  return cachedRequests
}

function writeRequests(requests: StoredRequest[]): void {
  if (!isBrowser()) return
  const sorted = sortRequests(requests)
  const raw = JSON.stringify(sorted)
  try {
    window.localStorage.setItem(STORAGE_KEY, raw)
    memoryOnly = false
  } catch {
    // Storage may be unavailable (private mode, quota). Keep the in-memory
    // copy for the current tab so the dashboard still reflects this session.
    memoryOnly = true
  }
  cachedRaw = raw
  cachedRequests = sorted
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function upsert(request: StoredRequest): void {
  const current = readRequests()
  const next = current.filter((item) => item.reference !== request.reference)
  writeRequests([request, ...next])
}

export function saveOrderRequest(details: RequestDetails): StoredOrderRequest {
  const request: StoredOrderRequest = {
    kind: 'order',
    reference: details.reference,
    createdAt: details.createdAt,
    status: 'new',
    note: '',
    details,
  }
  upsert(request)
  return request
}

export function saveInfoRequest(details: InfoRequestDetails): StoredInfoRequest {
  const request: StoredInfoRequest = {
    kind: 'info',
    reference: details.reference,
    createdAt: details.createdAt,
    status: 'new',
    note: '',
    details,
  }
  upsert(request)
  return request
}

export function updateRequest(
  reference: string,
  patch: Partial<Pick<StoredRequest, 'status' | 'note'>>,
): void {
  const current = readRequests()
  writeRequests(
    current.map((item) => (item.reference === reference ? { ...item, ...patch } : item)),
  )
}

export function removeRequest(reference: string): void {
  writeRequests(readRequests().filter((item) => item.reference !== reference))
}

/** Re-reads localStorage even if no storage event reached this tab. */
export function refreshRequests(): void {
  if (!memoryOnly) {
    cachedRaw = null
    cachedRequests = EMPTY
  }
  if (isBrowser()) window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(listener: () => void): () => void {
  if (!isBrowser()) return () => {}
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(CHANGE_EVENT, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(CHANGE_EVENT, listener)
  }
}

export function useRequests(): StoredRequest[] {
  return useSyncExternalStore(subscribe, readRequests, () => EMPTY)
}
