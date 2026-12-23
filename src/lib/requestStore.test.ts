import { afterEach, describe, expect, it, vi } from 'vitest'
import type { InfoRequestDetails, RequestDetails } from '../config/business'
import {
  readRequests,
  refreshRequests,
  removeRequest,
  saveInfoRequest,
  saveOrderRequest,
  updateRequest,
} from './requestStore'

function makeWindow(options: { failWrites?: boolean } = {}) {
  const storage = new Map<string, string>()
  const listeners = new Map<string, Set<(event: Event) => void>>()
  const state = { failWrites: Boolean(options.failWrites) }

  const fakeWindow = {
    localStorage: {
      getItem(key: string) {
        return storage.has(key) ? storage.get(key)! : null
      },
      setItem(key: string, value: string) {
        if (state.failWrites) throw new Error('Quota exceeded')
        storage.set(key, value)
      },
      removeItem(key: string) {
        storage.delete(key)
      },
    },
    addEventListener(type: string, listener: (event: Event) => void) {
      const set = listeners.get(type) ?? new Set()
      set.add(listener)
      listeners.set(type, set)
    },
    removeEventListener(type: string, listener: (event: Event) => void) {
      listeners.get(type)?.delete(listener)
    },
    dispatchEvent(event: Event) {
      listeners.get(event.type)?.forEach((listener) => listener(event))
      return true
    },
  }

  return { fakeWindow, storage, state }
}

function order(reference: string, createdAt: string): RequestDetails {
  return {
    reference,
    createdAt,
    product: 'Oceanic Scent 5 L',
    cartons: 2,
    bottles: 8,
    litres: 40,
    type: 'Professionnel',
    name: 'Amina Test',
    company: 'Épicerie du Port',
    phone: '+212 730 804 136',
    address: '12 rue des Dunes',
    city: 'Casablanca',
    email: 'amina@example.com',
    message: '',
  }
}

function info(reference: string, createdAt: string): InfoRequestDetails {
  return {
    reference,
    createdAt,
    audience: 'reseller',
    company: 'Épicerie du Port',
    name: 'Amina Test',
    email: 'amina@example.com',
    phone: '+212 730 804 136',
    address: '12 rue des Dunes',
    city: 'Casablanca',
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('requestStore', () => {
  it('is SSR-safe when no window exists', () => {
    expect(readRequests()).toEqual([])
    expect(() => saveOrderRequest(order('SLS-SSR-1', '2026-12-22T10:00:00.000Z'))).not.toThrow()
    expect(() => refreshRequests()).not.toThrow()
    expect(readRequests()).toEqual([])
  })

  it('stores, sorts and updates requests in localStorage', () => {
    const { fakeWindow, storage } = makeWindow()
    vi.stubGlobal('window', fakeWindow)

    saveOrderRequest(order('SLS-1', '2026-12-22T10:00:00.000Z'))
    saveInfoRequest(info('SLS-2', '2026-12-22T11:00:00.000Z'))

    const stored = readRequests()
    expect(stored.map((item) => item.reference)).toEqual(['SLS-2', 'SLS-1'])
    expect(stored[0].kind).toBe('info')
    expect(stored[0].status).toBe('new')
    expect(stored[1].details.name).toBe('Amina Test')
    expect(JSON.parse(storage.get('sealsi-requests')!)).toHaveLength(2)

    updateRequest('SLS-1', { status: 'confirmed', note: 'Rappelé, accord téléphonique.' })
    refreshRequests()
    const updated = readRequests().find((item) => item.reference === 'SLS-1')
    expect(updated?.status).toBe('confirmed')
    expect(updated?.note).toBe('Rappelé, accord téléphonique.')

    removeRequest('SLS-2')
    expect(readRequests().map((item) => item.reference)).toEqual(['SLS-1'])
  })

  it('keeps an in-memory copy when localStorage writes fail', () => {
    const { fakeWindow, state } = makeWindow({ failWrites: true })
    vi.stubGlobal('window', fakeWindow)

    saveOrderRequest(order('SLS-MEM', '2026-12-22T12:00:00.000Z'))
    expect(readRequests().map((item) => item.reference)).toEqual(['SLS-MEM'])

    state.failWrites = false
    saveInfoRequest(info('SLS-MEM-2', '2026-12-22T13:00:00.000Z'))
    expect(readRequests().map((item) => item.reference)).toEqual(['SLS-MEM-2', 'SLS-MEM'])
    expect(readRequests()[1].kind).toBe('order')
  })
})
