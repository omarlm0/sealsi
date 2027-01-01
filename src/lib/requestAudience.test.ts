import { describe, expect, it } from 'vitest'
import { requestAudience } from './requestAudience'
import type { StoredRequest } from './requestStore'

function order(type: string): StoredRequest {
  return {
    kind: 'order',
    reference: 'SLS-20270101-AB12',
    createdAt: '2027-01-01T10:00:00.000Z',
    status: 'new',
    note: '',
    details: {
      reference: 'SLS-20270101-AB12',
      createdAt: '2027-01-01T10:00:00.000Z',
      product: 'Oceanic Scent 5 L',
      cartons: 2,
      bottles: 8,
      litres: 40,
      type,
      name: 'Client Test',
      company: '',
      phone: '+212600000000',
      address: '1 rue Test',
      city: 'Casablanca',
      email: 'client@example.com',
      message: '',
    },
  }
}

function info(audience: 'reseller' | 'professional'): StoredRequest {
  return {
    kind: 'info',
    reference: 'SLS-20270101-CD34',
    createdAt: '2027-01-01T11:00:00.000Z',
    status: 'new',
    note: '',
    details: {
      reference: 'SLS-20270101-CD34',
      createdAt: '2027-01-01T11:00:00.000Z',
      audience,
      company: 'Établissement Test',
      name: '',
      email: '',
      phone: '+212611111111',
      address: '',
      city: 'Rabat',
    },
  }
}

describe('requestAudience', () => {
  it('classifies reseller orders in both site languages', () => {
    expect(requestAudience(order('Revendeur'))).toBe('reseller')
    expect(requestAudience(order('موزّع'))).toBe('reseller')
  })

  it('classifies professional (quote) orders in both site languages', () => {
    expect(requestAudience(order('Professionnel'))).toBe('professional')
    expect(requestAudience(order('محترف'))).toBe('professional')
  })

  it('classifies individual orders and unknown legacy values', () => {
    expect(requestAudience(order('Particulier'))).toBe('individual')
    expect(requestAudience(order('فرد'))).toBe('individual')
    expect(requestAudience(order('order'))).toBeNull()
  })

  it('uses the stable audience field on information requests', () => {
    expect(requestAudience(info('reseller'))).toBe('reseller')
    expect(requestAudience(info('professional'))).toBe('professional')
  })
})
