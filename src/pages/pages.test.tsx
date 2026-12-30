import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { FaqSection } from '../components/FaqSection'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ContactPage } from './ContactPage'
import { DashboardPage } from './DashboardPage'
import { FaqPage } from './FaqPage'
import { HomePage } from './HomePage'
import { InfoRequestPage } from './InfoRequestPage'
import { ProductPage } from './ProductPage'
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
    expect(html).toContain('class="hero-backdrop"')
    expect(html).toContain('/assets/oceanic-hero-mobile-480.webp')
  })

  it('renders the Arabic home with RTL copy and no French leaks', () => {
    const html = render('ar', <HomePage onNavigate={() => {}} />)
    expect(html).toContain(COPY.ar.hero.line1)
    expect(html).toContain(COPY.ar.hero.footnote)
    expect(html).not.toContain(COPY.fr.hero.footnote)
  })

  it('renders the product page with specs, dosage and localized alt text', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <ProductPage onNavigate={() => {}} />)
      expect(html).toContain(COPY[lang].product.title)
      expect(html).toContain(COPY[lang].product.specsTitle)
      expect(html).toContain(COPY[lang].product.dosageTitle)
      expect(html).toContain(COPY[lang].product.packagingTitle)
      expect(html).toContain(COPY[lang].common.packshotAlt)
      expect(html).toContain(COPY[lang].product.dosageAlt)
      expect(html).toContain('400')
      expect(html).not.toContain('€')
    }
  })

  it('renders the FAQ page with both audience sections and matching copy', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <FaqPage onNavigate={() => {}} />)
      expect(html).toContain(COPY[lang].faq.title)
      expect(html).toContain(COPY[lang].resellers.faq[0].question)
      expect(html).toContain(COPY[lang].pros.faq[0].question)
      expect(html).toContain(COPY[lang].faq.productLink)
    }
  })

  it('renders FAQ sections on the reseller and professional pages', () => {
    const resellerHtml = render(
      'fr',
      <ResellersPage cartons={2} onCartonsChange={() => {}} onNavigate={() => {}} />,
    )
    expect(resellerHtml).toContain(COPY.fr.resellers.faqEyebrow)
    expect(resellerHtml).toContain(COPY.fr.resellers.faq[0].question)

    const proHtml = render(
      'ar',
      <ProfessionalsPage cartons={2} onCartonsChange={() => {}} onNavigate={() => {}} />,
    )
    expect(proHtml).toContain(COPY.ar.pros.faqEyebrow)
    expect(proHtml).toContain(COPY.ar.pros.faq[0].question)
  })

  it('renders the homepage Why SEALSI section with links to product and FAQ', () => {
    const html = render('fr', <HomePage onNavigate={() => {}} />)
    expect(html).toContain(COPY.fr.home.whyEyebrow)
    expect(html).toContain(COPY.fr.home.whyPillars[0].title)
    expect(html).toContain('href="/produits/oceanic-scent-5l"')
    expect(html).toContain('href="/faq"')
  })

  it('renders the language switcher as crawlable links', () => {
    const html = render('fr', <Header page="produit" onNavigate={() => {}} />)
    expect(html).toContain('href="/produits/oceanic-scent-5l"')
    expect(html).toContain('href="/ar/produits/oceanic-scent-5l"')
    expect(html).toMatch(/hreflang="ar"/i)
    expect(html).toContain('aria-current="true"')
  })

  it('renders the four-column footer with product and FAQ links', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <Footer onNavigate={() => {}} />)
      expect(html).toContain(`href="${lang === 'ar' ? '/ar' : ''}/produits/oceanic-scent-5l"`)
      expect(html).toContain(`href="${lang === 'ar' ? '/ar' : ''}/faq"`)
      expect(html).toContain(COPY[lang].footer.discover)
      expect(html).toContain(COPY[lang].footer.order)
      expect(html).toContain(COPY[lang].footer.contact)
      expect(html).toContain('https://wa.me/212730804136')
      expect(html).toContain(COPY[lang].footer.whatsapp)
      expect(html).toContain('icon-whatsapp')
    }
  })

  it('exposes a reusable FAQ accordion section', () => {
    const html = render(
      'fr',
      <FaqSection
        id="faq-test"
        eyebrow="FAQ"
        title1="Questions"
        items={COPY.fr.resellers.faq.slice(0, 1)}
      />,
    )
    expect(html).toContain('<details')
    expect(html).toContain(COPY.fr.resellers.faq[0].answer)
  })

  it('shows the contact page in the nav and no longer renders WhatsApp links', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <Header page="accueil" onNavigate={() => {}} />)
      const contactItem = COPY[lang].nav.find((item) => item.page === 'contact')
      expect(contactItem).toBeDefined()
      expect(html).toContain(contactItem!.label)
      expect(html).toContain(`href="${lang === 'ar' ? '/ar' : ''}/contact"`)
      expect(html).not.toMatch(/whatsapp/i)
    }
  })

  it('labels the professional nav entry as a quote request and drops the order shortcut', () => {
    const html = render('fr', <Header page="accueil" onNavigate={() => {}} />)
    expect(html).toContain('Demander un devis')
    expect(html).not.toContain('Ma commande')
  })

  it('renders the contact page with direct contact details in both languages', () => {
    for (const lang of ['fr', 'ar'] as const) {
      const html = render(lang, <ContactPage onNavigate={() => {}} />)
      expect(html).toContain(COPY[lang].contact.title)
      expect(html).toContain('tel:+212730804136')
      expect(html).toContain('mailto:sealsi.contact@gmail.com')
      expect(html).not.toMatch(/whatsapp/i)
    }
  })

  it('shows the login gate when Supabase is configured and no browser session exists', () => {
    const html = render('fr', <DashboardPage onNavigate={() => {}} />)
    expect(html).toContain(COPY.fr.dashboard.loginTitle)
    expect(html).toContain(COPY.fr.dashboard.loginLead)
    expect(html).not.toContain(COPY.fr.dashboard.emptyTitle)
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
    // Resellers order directly: no company field and no quote wording.
    expect(html).not.toContain('id="company"')
    expect(html).not.toContain(COPY.fr.summary.quote)
    // Every contact field is required except the optional message.
    expect(html).toMatch(/id="email"[^>]*required/)
    expect(html).toMatch(/id="address"[^>]*required/)
    expect(html).not.toMatch(/id="message"[^>]*required/)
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
    // Professionals request a quote, so the company field stays.
    expect(html).toContain('id="company"')
    expect(html).toContain(COPY.fr.summary.quote)
    // The company and e-mail are required; only the message stays optional.
    expect(html).toMatch(/id="company"[^>]*required/)
    expect(html).toMatch(/id="email"[^>]*required/)
    expect(html).toMatch(/id="address"[^>]*required/)
    expect(html).not.toMatch(/id="message"[^>]*required/)
  })
})
