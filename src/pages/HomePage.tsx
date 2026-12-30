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
        <picture className="hero-backdrop" aria-hidden="true">
          <source
            media="(max-width: 760px)"
            srcSet="/assets/oceanic-hero-mobile-480.webp 480w, /assets/oceanic-hero-mobile-720.webp 720w, /assets/oceanic-hero-mobile.webp 931w"
            sizes="100vw"
            width={931}
            height={836}
          />
          <img
            src="/assets/oceanic-hero-1280.webp"
            srcSet="/assets/oceanic-hero-640.webp 640w, /assets/oceanic-hero-960.webp 960w, /assets/oceanic-hero-1280.webp 1280w, /assets/oceanic-hero-1600.webp 1600w, /assets/oceanic-hero.webp 1881w"
            sizes="100vw"
            alt=""
            width={1881}
            height={836}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow">{c.hero.eyebrow}</span>
            <h1>
              <span className="visually-hidden">{c.hero.context} </span>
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
              sizes="(max-width: 760px) 100vw, (max-width: 1050px) 55vw, 50vw"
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
            <a className="text-link" href={hrefFor('produit')} onClick={go('produit')}>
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

      <section className="section why-section" aria-labelledby="home-why-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c.home.whyEyebrow}</span>
              <h2 id="home-why-title">
                {c.home.whyTitle1}
                <br />
                {c.home.whyTitle2}
              </h2>
            </div>
            <p>{c.home.whyLead}</p>
          </div>

          <div className="why-grid">
            {c.home.whyPillars.map((item, index) => (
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
            <a className="btn btn-primary" href={hrefFor('produit')} onClick={go('produit')}>
              {c.home.whyProduct} <Icon name="arrow" />
            </a>
            <a className="btn btn-outline" href={hrefFor('faq')} onClick={go('faq')}>
              {c.home.whyFaq}
            </a>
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
