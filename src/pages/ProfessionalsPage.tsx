import type { MouseEvent } from 'react'
import { PRODUCT } from '../data/site'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { ContactRibbon } from '../components/ContactRibbon'
import { Icon } from '../components/Icon'
import { OrderForm } from '../components/OrderForm'
import { Packshot } from '../components/Packshot'
import { whatsappLink } from '../config/business'

type ProfessionalsPageProps = {
  cartons: number
  onCartonsChange: (cartons: number) => void
  onNavigate: (page: PageId, section?: string) => void
}

export function ProfessionalsPage({
  cartons,
  onCartonsChange,
  onNavigate,
}: ProfessionalsPageProps) {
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
            <span className="eyebrow">{c.pros.heroEyebrow}</span>
            <h1>
              {c.pros.heroTitle1}
              <br />
              {c.pros.heroTitle2}
            </h1>
            <p>{c.pros.heroLead}</p>
            <div className="btn-row">
              <a
                className="btn btn-primary"
                href={hrefFor('professionnels', 'commande')}
                onClick={go('professionnels', 'commande')}
              >
                {c.pros.heroButton} <Icon name="arrow" />
              </a>
              <a
                className="btn btn-outline"
                href={whatsappLink(c.pros.directMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" /> {c.pros.whatsappButton}
              </a>
            </div>
          </div>

          <div className="service-visual" aria-hidden="true">
            {Array.from({ length: PRODUCT.bottlesPerCarton }, (_, index) => (
              <Packshot key={index} sizes="(max-width: 760px) 40vw, 20vw" />
            ))}
            <div className="carton-label">
              <Icon name="box" />
              <div>
                <strong>
                  {PRODUCT.bottlesPerCarton} × {PRODUCT.volumeL} L
                </strong>
                {c.pros.perCarton}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section order-section" id="commande" aria-labelledby="commande-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c.pros.packagesEyebrow}</span>
              <h2 id="commande-title">{c.request.title}</h2>
            </div>
            <p>{c.request.lead}</p>
          </div>

          <OrderForm
            cartons={cartons}
            onCartonsChange={onCartonsChange}
            onNavigate={onNavigate}
            audience="professional"
          />
        </div>
      </section>

      <ContactRibbon onNavigate={onNavigate} />
    </main>
  )
}
