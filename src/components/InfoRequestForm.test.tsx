import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { InfoRequestForm, validate } from './InfoRequestForm'
import { LanguageProvider } from '../i18n/LanguageContext'
import { COPY } from '../i18n/copy'
import type { InfoFormValues } from './InfoRequestForm'

const EMPTY: InfoFormValues = {
  company: '',
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  consent: false,
}

const VALID: InfoFormValues = {
  company: 'Épicerie du Port',
  name: 'Amina Test',
  email: 'amina@example.com',
  phone: '+212 657 567 890',
  address: '12 rue du Port',
  city: 'Casablanca',
  consent: true,
}

function render(lang: 'fr' | 'ar', audience: 'professional' | 'reseller') {
  return renderToStaticMarkup(
    <LanguageProvider initialLang={lang}>
      <InfoRequestForm audience={audience} labelledBy="info-title" onNavigate={() => {}} />
    </LanguageProvider>,
  )
}

describe('info request validation', () => {
  it('rejects an empty form and lists every required field', () => {
    const errors = validate(EMPTY, 'professional', COPY.fr)
    expect(Object.keys(errors).sort()).toEqual(
      ['address', 'city', 'company', 'consent', 'email', 'phone'].sort(),
    )
  })

  it('always requires the company/store name, even for resellers', () => {
    const errors = validate({ ...VALID, company: '' }, 'reseller', COPY.fr)
    expect(errors.company).toBe(COPY.fr.infoRequest.errors.company)
  })

  it('requires the contact name only for resellers', () => {
    expect(validate({ ...VALID, name: '' }, 'professional', COPY.fr).name).toBeUndefined()
    expect(validate({ ...VALID, name: '' }, 'reseller', COPY.fr).name).toBe(
      COPY.fr.infoRequest.errors.name,
    )
  })

  it('accepts a complete form in both languages', () => {
    expect(validate(VALID, 'professional', COPY.fr)).toEqual({})
    expect(validate(VALID, 'reseller', COPY.ar)).toEqual({})
  })
})

describe('info request form markup', () => {
  it('renders the required company field in French for professionals', () => {
    const html = render('fr', 'professional')
    expect(html).toContain('id="info-company"')
    expect(html).toContain(COPY.fr.infoRequest.companyLabel)
    expect(html).toContain('aria-labelledby="info-title"')
    expect(html).toContain(COPY.fr.infoRequest.submit)
  })

  it('uses the Arabic labels for Arabic visitors', () => {
    const html = render('ar', 'professional')
    expect(html).toContain(COPY.ar.infoRequest.companyLabel)
    expect(html).toContain(COPY.ar.infoRequest.submit)
  })

  it('labels the reseller field as a store name', () => {
    const html = render('ar', 'reseller')
    expect(html).toContain(COPY.ar.infoRequest.companyLabelReseller)
    // The reseller contact name is required, so it has no "optional" hint.
    expect(html).not.toContain(COPY.ar.request.fields.optional)
  })
})
