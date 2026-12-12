import { describe, expect, it } from 'vitest'
import { COPY } from '../i18n/copy'
import { validate } from './OrderForm'

const VALID = {
  name: 'Amina Test',
  company: 'Épicerie du Port',
  phone: '+212 730 804 136',
  email: 'amina@example.com',
  address: '12 rue des Dunes',
  city: 'Casablanca',
  message: '',
  consent: true,
}

describe('order form validation', () => {
  it('requires company and e-mail on audience forms but keeps the message optional', () => {
    expect(
      validate(VALID, COPY.fr.request.errors, {
        requireCompany: true,
        requireEmail: true,
      }),
    ).toEqual({})

    const missing = validate(
      { ...VALID, company: '', email: '', address: '', message: '' },
      COPY.fr.request.errors,
      { requireCompany: true, requireEmail: true },
    )

    expect(missing.company).toBe(COPY.fr.request.errors.company)
    expect(missing.email).toBe(COPY.fr.request.errors.email)
    expect(missing.address).toBe(COPY.fr.request.errors.address)
    expect(missing.message).toBeUndefined()
  })

  it('does not require a company for resellers', () => {
    expect(
      validate(
        { ...VALID, company: '' },
        COPY.fr.request.errors,
        { requireEmail: true },
      ),
    ).toEqual({})
  })

  it('keeps the e-mail optional on the general order page', () => {
    expect(validate({ ...VALID, email: '' }, COPY.fr.request.errors)).toEqual({})
  })
})
