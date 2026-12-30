import { describe, expect, it } from 'vitest'
import { CONTACT, absoluteUrl, buildReference } from './business'

describe('business helpers', () => {
  it('builds absolute canonical URLs', () => {
    expect(absoluteUrl('/selection')).toBe('https://www.sealsi.com/selection')
    expect(absoluteUrl('selection')).toBe('https://www.sealsi.com/selection')
  })

  it('creates a dated reference', () => {
    expect(buildReference(new Date(2026, 10, 4))).toMatch(/^SLS-20261104-[A-Z0-9]{4}$/)
  })

  it('uses the confirmed contact e-mail and phone number', () => {
    expect(CONTACT.email).toBe('sealsi.contact@gmail.com')
    expect(CONTACT.phoneDisplay).toBe('+212 730 804 136')
    expect(CONTACT.phoneHref).toBe('tel:+212730804136')
    expect(CONTACT.whatsappUrl).toBe('https://wa.me/212730804136')
  })
})
