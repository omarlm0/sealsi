import type { MouseEvent } from 'react'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { BenefitsBar } from '../components/BenefitsBar'
import { ContactRibbon } from '../components/ContactRibbon'
import { Icon } from '../components/Icon'
import type { IconName } from '../components/Icon'
import { Packshot } from '../components/Packshot'

type HomePageProps = {
  onNavigate: (page: PageId, section?: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { c, hrefFor } = useLanguage()

  const go = (page: PageId, section?: string) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(page, section)
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow">{c.hero.eyebrow}</span>
            <h1>
              {c.hero.line1}
              <br />
              <em>
                {c.hero.line2}
                <br />
                {c.hero.line3}
              </em>
            </h1>
            <p>{c.hero.lead}</p>
            <div className="btn-row">
              <a className="btn btn-gold" href={hrefFor('revendeurs')} onClick={go('revendeurs')}>
                {c.hero.resellers} <Icon name="arrow" />
              </a>
              <a
                className="btn btn-ghost"
                href={hrefFor('professionnels')}
                onClick={go('professionnels')}
              >
                {c.hero.professionals} <Icon name="arrow" />
              </a>
            </div>
            <div className="hero-meta">
              {c.hero.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <p className="hero-footnote">{c.hero.footnote}</p>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <span className="hero-halo" />
            <img
              className="hero-signature"
              src="/assets/sealsi-oceanic-signature-700.webp"
              srcSet="/assets/sealsi-oceanic-signature-700.webp 700w, /assets/sealsi-oceanic-signature-1000.webp 1000w, /assets/sealsi-oceanic-signature.webp 1400w"
              sizes="(max-width: 949px) 100vw, 48vw"
              alt=""
              width={1400}
              height={1078}
              loading="eager"
              decoding="async"
            />
            <span className="hero-ring" />
            <span className="hero-sparkle hero-sparkle-a" />
            <span className="hero-sparkle hero-sparkle-b" />
            <div className="hero-bottle-stage">
              <Packshot
                className="hero-bottle"
                priority
                alt=""
                sizes="(max-width: 949px) 70vw, 34vw"
              />
              <span className="hero-bottle-shadow" />
            </div>
          </div>
        </div>
        <span className="hero-caption" aria-hidden="true">
          {c.hero.caption}
        </span>
      </section>

      <BenefitsBar />

      <section className="section editorial" id="univers">
        <div className="wrap editorial-grid">
          <div className="signature-stage">
            <img
              src="/assets/sealsi-oceanic-signature.webp"
              srcSet="/assets/sealsi-oceanic-signature-700.webp 700w, /assets/sealsi-oceanic-signature-1000.webp 1000w, /assets/sealsi-oceanic-signature.webp 1400w"
              sizes="(max-width: 760px) 90vw, 45vw"
              alt={c.home.signatureAlt}
              width={1400}
              height={1078}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">{c.home.signatureEyebrow}</span>
            <div className="mini-rule" aria-hidden="true" />
            <h2>
              {c.home.signatureTitle1}
              <br />
              {c.home.signatureTitle2}
            </h2>
            <p>{c.home.signatureLead}</p>
            <a className="text-link" href={hrefFor('demande')} onClick={go('demande')}>
              {c.home.signatureLink} <Icon name="arrow" />
            </a>
          </div>
        </div>

        <div className="wrap editorial-grid editorial-product">
          <div className="editorial-copy">
            <span className="eyebrow">{c.home.productEyebrow}</span>
            <div className="mini-rule" aria-hidden="true" />
            <p>{c.home.productLead}</p>
            <a className="text-link" href={hrefFor('demande')} onClick={go('demande')}>
              {c.home.productLink} <Icon name="arrow" />
            </a>
          </div>
          <div className="product-stage">
            <Packshot alt={c.home.productAlt} sizes="(max-width: 760px) 220px, 270px" />
          </div>
        </div>
      </section>

      <section className="section pro-section" aria-labelledby="pro-title">
        <div className="wrap pro-grid">
          <div>
            <span className="eyebrow">{c.home.proEyebrow}</span>
            <h2 id="pro-title">
              {c.home.proTitle1}
              <br />
              {c.home.proTitle2}
            </h2>
            <p>{c.home.proLead}</p>
            <div className="btn-row">
              <a
                className="btn btn-white"
                href={hrefFor('revendeurs')}
                onClick={go('revendeurs')}
              >
                {c.hero.resellers} <Icon name="arrow" />
              </a>
              <a
                className="btn btn-ghost"
                href={hrefFor('professionnels')}
                onClick={go('professionnels')}
              >
                {c.hero.professionals} <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="pro-features">
            {c.home.proFeatures.map((feature) => (
              <div className="pro-feature" key={feature.title}>
                <Icon name={feature.icon as IconName} />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactRibbon onNavigate={onNavigate} />
    </main>
  )
}
