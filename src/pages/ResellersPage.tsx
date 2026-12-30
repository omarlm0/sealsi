import type { MouseEvent } from 'react'
import { PRODUCT } from '../data/site'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { ContactRibbon } from '../components/ContactRibbon'
import { FaqSection } from '../components/FaqSection'
import { Icon } from '../components/Icon'
import { OrderForm } from '../components/OrderForm'
import { Packshot } from '../components/Packshot'

type ResellersPageProps = {
  cartons: number
  onCartonsChange: (cartons: number) => void
  onNavigate: (page: PageId, section?: string) => void
}

export function ResellersPage({ cartons, onCartonsChange, onNavigate }: ResellersPageProps) {
  const { c, hrefFor } = useLanguage()

  const go = (page: PageId, section?: string) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(page, section)
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="service-hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">{c.resellers.heroEyebrow}</span>
            <h1>
              {c.resellers.heroTitle1}
              <br />
              {c.resellers.heroTitle2}
            </h1>
            <p>{c.resellers.heroLead}</p>
            <div className="btn-row">
              <a
                className="btn btn-gold"
                href={hrefFor('revendeurs', 'commande')}
                onClick={go('revendeurs', 'commande')}
              >
                {c.resellers.heroButton} <Icon name="arrow" />
              </a>
              <a
                className="btn btn-outline"
                href={hrefFor('contact')}
                onClick={go('contact')}
              >
                <Icon name="phone" /> {c.resellers.contactButton}
              </a>
            </div>
          </div>

          <div className="service-visual" aria-hidden="true">
            {Array.from({ length: PRODUCT.bottlesPerCarton }, (_, index) => (
              <Packshot key={index} sizes="(max-width: 760px) 40vw, 20vw" alt="" />
            ))}
            <div className="carton-label">
              <Icon name="box" />
              <div>
                <strong>
                  {PRODUCT.bottlesPerCarton} × {PRODUCT.volumeL} L
                </strong>
                {c.resellers.perCarton}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section order-section" id="commande" aria-labelledby="commande-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c.resellers.packagesEyebrow}</span>
              <h2 id="commande-title">{c.request.title}</h2>
            </div>
            <p>{c.request.lead}</p>
          </div>

          <OrderForm
            cartons={cartons}
            onCartonsChange={onCartonsChange}
            onNavigate={onNavigate}
            audience="reseller"
          />
        </div>
      </section>

      <FaqSection
        id="faq"
        eyebrow={c.resellers.faqEyebrow}
        title1={c.resellers.faqTitle1}
        title2={c.resellers.faqTitle2}
        items={c.resellers.faq}
        tone="ivory"
      />

      <ContactRibbon onNavigate={onNavigate} />
    </main>
  )
}
