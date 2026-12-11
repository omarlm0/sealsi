import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { Header } from '../components/Header'
import { HomePage } from './HomePage'
import { InfoRequestPage } from './InfoRequestPage'
import { ProfessionalsPage } from './ProfessionalsPage'
import { ResellersPage } from './ResellersPage'
import { LanguageProvider } from '../i18n/LanguageContext'
import { COPY } from '../i18n/copy'

function render(lang: 'fr' | 'ar', node: ReactNode) {
  return renderToStaticMarkup(
    <LanguageProvider initialLang={lang}>{node}</LanguageProvider>,
  )
}

describe('bilingual server render', () => {
  it('renders the French home with its dosage footnote', () => {
    const html = render('fr', <HomePage onNavigate={() => {}} />)
    expect(html).toContain(COPY.fr.hero.line1)
    expect(html).toContain(COPY.fr.hero.footnote)
    expect(html).toContain('class="hero-footnote"')
  })

  it('renders the Arabic home with RTL copy and no French leaks', () => {
    const html = render('ar', <HomePage onNavigate={() => {}} />)
    expect(html).toContain(COPY.ar.hero.line1)
    expect(html).toContain(COPY.ar.hero.footnote)
    expect(html).not.toContain(COPY.fr.hero.footnote)
  })

  it('keeps the cart label inside its accessible name (FR)', () => {
    const html = render('fr', <Header page="accueil" cartons={2} onNavigate={() => {}} />)
    const label = COPY.fr.header.cartAria(2)
    expect(label).toContain(COPY.fr.header.cart)
    expect(html).toContain(`aria-label="${label}"`)
  })

  it('keeps the cart label inside its accessible name (AR)', () => {
    const html = render('ar', <Header page="accueil" cartons={1} onNavigate={() => {}} />)
    const label = COPY.ar.header.cartAria(1)
    expect(label).toContain(COPY.ar.header.cart)
    expect(html).toContain(`aria-label="${label}"`)
  })

  it('keeps the WhatsApp label inside its accessible name in both languages', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <Header page="accueil" cartons={0} onNavigate={() => {}} />)
      expect(COPY[lang].header.whatsappAria).toContain('WhatsApp')
      expect(html).toContain(`aria-label="${COPY[lang].header.whatsappAria}"`)
    }
  })

  it('renders the professional info form page in Arabic', () => {
    const html = render(
      'ar',
      <InfoRequestPage audience="professional" onNavigate={() => {}} />,
    )
    expect(html).toContain(COPY.ar.infoRequest.title)
    expect(html).toContain('aria-labelledby="info-page-title"')
    expect(html).not.toContain('undefined')
  })

  it('embeds the quantity + contact form on the reseller page', () => {
    const html = render(
      'fr',
      <ResellersPage cartons={2} onCartonsChange={() => {}} onNavigate={() => {}} />,
    )
    expect(html).toContain(COPY.fr.resellers.heroTitle1)
    expect(html).toContain('id="quantity"')
    expect(html).toContain('id="contact-title"')
    expect(html).not.toContain('volume-card')
  })

  it('embeds the quantity + contact form on the professional page', () => {
    const html = render(
      'fr',
      <ProfessionalsPage cartons={2} onCartonsChange={() => {}} onNavigate={() => {}} />,
    )
    expect(html).toContain(COPY.fr.pros.heroTitle1)
    expect(html).toContain('id="quantity"')
    expect(html).toContain('id="contact-title"')
    expect(html).not.toContain('volume-card')
  })
})
