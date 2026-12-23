import type { PageId } from '../data/site'
import { CONTACT } from '../config/business'
import { Icon } from '../components/Icon'
import { useLanguage } from '../i18n/LanguageContext'

type ContactPageProps = {
  onNavigate: (page: PageId, section?: string) => void
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { c, hrefFor } = useLanguage()

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="wrap">
        <div className="page-head contact-head">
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
            / {c.contact.breadcrumbCurrent}
          </nav>

          <span className="eyebrow">{c.contact.eyebrow}</span>
          <h1>{c.contact.title}</h1>
          <p className="lead">{c.contact.lead}</p>
        </div>

        <section className="contact-grid" aria-label={c.contact.eyebrow}>
          <article className="contact-card">
            <span className="contact-card-icon" aria-hidden="true">
              <Icon name="phone" />
            </span>
            <h2>{c.contact.phoneTitle}</h2>
            <p>{c.contact.phoneText}</p>
            <a className="contact-card-link" href={CONTACT.phoneHref} dir="ltr">
              {CONTACT.phoneDisplay} <Icon name="arrow" />
            </a>
          </article>

          <article className="contact-card">
            <span className="contact-card-icon" aria-hidden="true">
              <Icon name="mail" />
            </span>
            <h2>{c.contact.emailTitle}</h2>
            <p>{c.contact.emailText}</p>
            <a className="contact-card-link" href={`mailto:${CONTACT.email}`} dir="ltr">
              {CONTACT.email} <Icon name="arrow" />
            </a>
          </article>

          <article className="contact-card contact-card-accent">
            <span className="contact-card-icon" aria-hidden="true">
              <Icon name="message" />
            </span>
            <h2>{c.contact.orderTitle}</h2>
            <p>{c.contact.orderText}</p>
            <a
              className="btn btn-primary"
              href={hrefFor('demande')}
              onClick={(event) => {
                event.preventDefault()
                onNavigate('demande')
              }}
            >
              {c.contact.orderButton} <Icon name="arrow" />
            </a>
          </article>
        </section>

        <section className="contact-process" aria-labelledby="contact-process-title">
          <div>
            <span className="eyebrow">{c.contact.eyebrow}</span>
            <h2 id="contact-process-title">{c.contact.processTitle}</h2>
          </div>
          <ol className="contact-steps">
            {c.contact.processSteps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <p className="contact-note">{c.contact.note}</p>
        </section>
      </div>
    </main>
  )
}
