import { InfoRequestForm } from '../components/InfoRequestForm'
import type { InfoAudience } from '../config/business'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

type InfoRequestPageProps = {
  audience: InfoAudience
  onNavigate: (page: PageId, section?: string) => void
}

/**
 * Dedicated information-request page: the professional and reseller landing
 * pages now embed the full quantity + contact form, while this focused page
 * stays available for audience-specific quote requests and deep links.
 */
export function InfoRequestPage({ audience, onNavigate }: InfoRequestPageProps) {
  const { c, hrefFor } = useLanguage()
  const parentPage: PageId =
    audience === 'professional' ? 'professionnels' : 'revendeurs'
  const parentLabel =
    c.nav.find((item) => item.page === parentPage)?.label ?? ''

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="wrap">
        <div className="page-head info-page-head">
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
            /{' '}
            <a
              href={hrefFor(parentPage)}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(parentPage)
              }}
            >
              {parentLabel}
            </a>{' '}
            / {c.infoRequest.breadcrumbCurrent}
          </nav>

          <span className="eyebrow">{c.infoRequest.eyebrow}</span>
          <h1 id="info-page-title">{c.infoRequest.title}</h1>
          <p className="lead">{c.infoRequest.lead}</p>
        </div>

        <div className="info-page-body">
          <InfoRequestForm
            audience={audience}
            labelledBy="info-page-title"
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </main>
  )
}
