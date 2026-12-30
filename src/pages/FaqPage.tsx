import type { MouseEvent } from 'react'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { ContactRibbon } from '../components/ContactRibbon'
import { FaqSection } from '../components/FaqSection'
import { Icon } from '../components/Icon'

type FaqPageProps = {
  onNavigate: (page: PageId, section?: string) => void
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const { c, hrefFor } = useLanguage()

  const go = (page: PageId, section?: string) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(page, section)
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="wrap">
        <div className="page-head faq-page-head">
          <nav className="breadcrumb" aria-label={c.common.breadcrumbAria}>
            <a
              href={hrefFor('accueil')}
              onClick={(event) => {
                event.preventDefault()
                onNavigate('accueil')
              }}
            >
              {c.common.home}
            </a>{' '}
            / {c.faq.breadcrumbCurrent}
          </nav>

          <span className="eyebrow">{c.faq.eyebrow}</span>
          <h1>{c.faq.title}</h1>
          <p className="lead">{c.faq.lead}</p>
        </div>
      </div>

      <FaqSection
        id="faq-revendeurs"
        eyebrow={c.faq.resellersEyebrow}
        title1={c.faq.resellersTitle}
        items={c.resellers.faq}
        tone="ivory"
      />
      <FaqSection
        id="faq-professionnels"
        eyebrow={c.faq.professionalsEyebrow}
        title1={c.faq.professionalsTitle}
        items={c.pros.faq}
      />

      <section className="section faq-more" aria-label={c.faq.eyebrow}>
        <div className="wrap faq-more-grid">
          <article className="faq-more-card">
            <h2>{c.faq.productTitle}</h2>
            <p>{c.faq.productText}</p>
            <a className="text-link" href={hrefFor('produit')} onClick={go('produit')}>
              {c.faq.productLink} <Icon name="arrow" />
            </a>
          </article>
          <article className="faq-more-card faq-more-card-accent">
            <h2>{c.faq.quoteTitle}</h2>
            <p>{c.faq.quoteText}</p>
            <a
              className="btn btn-gold"
              href={hrefFor('demande')}
              onClick={go('demande')}
            >
              {c.faq.quoteLink} <Icon name="arrow" />
            </a>
          </article>
        </div>
      </section>

      <ContactRibbon onNavigate={onNavigate} />
    </main>
  )
}
