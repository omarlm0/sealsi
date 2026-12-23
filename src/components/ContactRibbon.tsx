import { CONTACT } from '../config/business'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { Icon } from './Icon'

type ContactRibbonProps = {
  onNavigate: (page: PageId, section?: string) => void
}

export function ContactRibbon({ onNavigate }: ContactRibbonProps) {
  const { c, hrefFor } = useLanguage()

  return (
    <section className="contact-ribbon" aria-labelledby="contact-ribbon-title">
      <div className="wrap">
        <div>
          <h2 id="contact-ribbon-title">{c.contactRibbon.title}</h2>
          <p>{c.contactRibbon.lead}</p>
        </div>
        <div className="contact-ribbon-actions">
          <a
            className="btn btn-primary"
            href={hrefFor('contact')}
            onClick={(event) => {
              event.preventDefault()
              onNavigate('contact')
            }}
          >
            {c.contactRibbon.button} <Icon name="arrow" />
          </a>
          <div className="contact-ribbon-direct">
            <a href={CONTACT.phoneHref} dir="ltr">
              <Icon name="phone" /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
