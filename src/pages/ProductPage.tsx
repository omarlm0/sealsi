import type { MouseEvent } from 'react'
import { PRODUCT } from '../data/site'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { BenefitsBar } from '../components/BenefitsBar'
import { ContactRibbon } from '../components/ContactRibbon'
import { Icon } from '../components/Icon'
import { Packshot } from '../components/Packshot'

type ProductPageProps = {
  onNavigate: (page: PageId, section?: string) => void
}

export function ProductPage({ onNavigate }: ProductPageProps) {
  const { c, hrefFor } = useLanguage()

  const go = (page: PageId, section?: string) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(page, section)
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="product-hero">
        <div className="wrap">
          <nav className="breadcrumb product-breadcrumb" aria-label={c.common.breadcrumbAria}>
            <a
              href={hrefFor('accueil')}
              onClick={(event) => {
                event.preventDefault()
                onNavigate('accueil')
              }}
            >
              {c.common.home}
            </a>{' '}
            / {c.product.breadcrumbCurrent}
          </nav>

          <div className="product-hero-grid">
            <div className="product-hero-copy">
              <span className="eyebrow">{c.product.eyebrow}</span>
              <h1>
                {c.product.title}
                <br />
                <em>{c.product.titleLine2}</em>
              </h1>
              <p className="lead">{c.product.lead}</p>

              <div className="product-meta">
                {c.product.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="btn-row">
                <a
                  className="btn btn-primary"
                  href={hrefFor('demande')}
                  onClick={go('demande')}
                >
                  {c.product.primaryCta} <Icon name="arrow" />
                </a>
                <a
                  className="btn btn-outline"
                  href={hrefFor('revendeurs')}
                  onClick={go('revendeurs')}
                >
                  {c.product.secondaryCta}
                </a>
              </div>

              <a
                className="text-link product-pro-link"
                href={hrefFor('professionnels')}
                onClick={go('professionnels')}
              >
                {c.product.prosCta} <Icon name="arrow" />
              </a>
              <p className="product-footnote">{c.product.footnote}</p>
            </div>

            <div className="product-hero-visual">
              <div className="product-hero-halo" aria-hidden="true" />
              <Packshot
                priority
                alt={c.common.packshotAlt}
                sizes="(max-width: 760px) 62vw, 340px"
              />
              <div className="product-hero-badge">
                <strong>
                  {PRODUCT.bottlesPerCarton} × {PRODUCT.volumeL} L
                </strong>
                <span>
                  {PRODUCT.bottlesPerCarton * PRODUCT.volumeL} L / {c.common.cartonWord(1)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BenefitsBar />

      <section
        className="section product-specs"
        id="caracteristiques"
        aria-labelledby="product-specs-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c.product.specsEyebrow}</span>
              <h2 id="product-specs-title">{c.product.specsTitle}</h2>
            </div>
            <p>{c.product.specsLead}</p>
          </div>

          <dl className="spec-grid">
            {c.product.specs.map((spec) => (
              <div className="spec-card" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        className="section product-dosage"
        id="dosage"
        aria-labelledby="product-dosage-title"
      >
        <div className="wrap product-split">
          <div className="product-split-copy">
            <span className="eyebrow">{c.product.dosageEyebrow}</span>
            <h2 id="product-dosage-title">{c.product.dosageTitle}</h2>
            <p className="lead">{c.product.dosageLead}</p>

            <div className="dosage-steps">
              {c.product.dosageSteps.map((step, index) => (
                <article className="dosage-step" key={step.title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="product-usage-note">{c.product.usageNote}</p>
          </div>

          <div className="product-dosage-visual">
            <div className="product-dosage-halo" aria-hidden="true" />
            <Packshot
              alt={c.product.dosageAlt}
              sizes="(max-width: 760px) 62vw, 340px"
            />
          </div>
        </div>
      </section>

      <section
        className="section product-packaging"
        id="conditionnement"
        aria-labelledby="product-packaging-title"
      >
        <div className="wrap product-split product-split-reverse">
          <div className="packaging-stage" aria-hidden="true">
            {Array.from({ length: PRODUCT.bottlesPerCarton }, (_, index) => (
              <Packshot key={index} alt="" sizes="(max-width: 760px) 30vw, 150px" />
            ))}
          </div>

          <div className="product-split-copy">
            <span className="eyebrow">{c.product.packagingEyebrow}</span>
            <h2 id="product-packaging-title">{c.product.packagingTitle}</h2>
            <p className="lead">{c.product.packagingLead}</p>
            <ul className="packaging-points">
              {c.product.packagingPoints.map((point) => (
                <li key={point}>
                  <Icon name="check" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="section why-section product-why"
        aria-labelledby="product-why-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c.product.whyEyebrow}</span>
              <h2 id="product-why-title">{c.product.whyTitle}</h2>
            </div>
            <p>{c.product.whyLead}</p>
          </div>

          <div className="why-grid">
            {c.product.whyItems.map((item, index) => (
              <article className="why-card" key={item.title}>
                <span className="why-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="why-actions">
            <a
              className="btn btn-primary"
              href={hrefFor('demande')}
              onClick={go('demande')}
            >
              {c.product.primaryCta} <Icon name="arrow" />
            </a>
            <a className="btn btn-outline" href={hrefFor('faq')} onClick={go('faq')}>
              {c.product.faqLink}
            </a>
          </div>
        </div>
      </section>

      <ContactRibbon onNavigate={onNavigate} />
    </main>
  )
}
