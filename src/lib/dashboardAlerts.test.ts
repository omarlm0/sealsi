import { describe, expect, it } from 'vitest'
import { COPY } from '../i18n/copy'
import type { StoredRequest } from './requestStore'
import {
  describeRequest,
  findNewRequests,
  requestClientName,
} from './dashboardAlerts'

function order(overrides: Partial<StoredRequest> = {}): StoredRequest {
  return {
    kind: 'order',
    reference: 'SLS-20261228-AB12',
    createdAt: '2026-12-28T10:00:00.000Z',
    status: 'new',
    note: '',
    details: {
      reference: 'SLS-20261228-AB12',
      createdAt: '2026-12-28T10:00:00.000Z',
      product: 'Oceanic Scent 5 L',
      cartons: 3,
      bottles: 12,
      litres: 60,
      type: 'Revendeur',
      name: 'Hôtel Atlas',
      company: '',
      phone: '+212600000000',
      address: '12 rue de la Plage',
      city: 'Casablanca',
      email: 'client@example.com',
      message: '',
    },
    ...overrides,
  } as StoredRequest
}

function info(overrides: Partial<StoredRequest> = {}): StoredRequest {
  return {
    kind: 'info',
    reference: 'SLS-20261228-CD34',
    createdAt: '2026-12-28T11:00:00.000Z',
    status: 'new',
    note: '',
    details: {
      reference: 'SLS-20261228-CD34',
      createdAt: '2026-12-28T11:00:00.000Z',
      audience: 'reseller',
      company: 'Épicerie Océan',
      name: '',
      email: '',
      phone: '+212611111111',
      address: '',
      city: 'Rabat',
    },
    ...overrides,
  } as StoredRequest
}

describe('dashboard alerts', () => {
  it('detects only requests whose reference is not known yet', () => {
    const known = new Set(['SLS-20261228-AB12'])
    const fresh = info()
    expect(findNewRequests(known, [order(), fresh])).toEqual([fresh])
  })

  it('builds a readable summary and client name', () => {
    expect(describeRequest(order(), COPY.fr)).toBe(
      'Commande · Revendeur · 3 cartons',
    )
    expect(describeRequest(info(), COPY.fr)).toBe('Demande d’information · Revendeur')
    expect(describeRequest(info(), COPY.ar)).not.toBe(describeRequest(info(), COPY.fr))
    expect(requestClientName(order())).toBe('Hôtel Atlas')
    expect(requestClientName(info())).toBe('Épicerie Océan')
  })

  it('labels quote requests separately from resellers', () => {
    const quote = order({
      details: { ...order().details, type: 'Professionnel' },
    } as Partial<StoredRequest>)
    expect(describeRequest(quote, COPY.fr)).toBe('Commande · Devis · 3 cartons')

    const proInfo = info({
      details: { ...info().details, audience: 'professional' },
    } as Partial<StoredRequest>)
    expect(describeRequest(proInfo, COPY.fr)).toBe(
      'Demande d’information · Devis',
    )
  })

  it('falls back to the reference when no name is available', () => {
    const unnamed = info({
      details: { ...info().details, company: '' },
    } as Partial<StoredRequest>)
    expect(requestClientName(unnamed)).toBe('SLS-20261228-CD34')
  })
})
