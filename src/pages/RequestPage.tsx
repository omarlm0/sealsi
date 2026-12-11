import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { OrderForm } from '../components/OrderForm'

type RequestPageProps = {
  cartons: number
  onCartonsChange: (cartons: number) => void
  onNavigate: (page: PageId, section?: string) => void
}

export function RequestPage({ cartons, onCartonsChange, onNavigate }: RequestPageProps) {
  const { c, hrefFor } = useLanguage()

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="wrap">
        <div className="page-head">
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
            / {c.request.breadcrumbCurrent}
          </nav>

          <ol className="order-steps" aria-label={c.request.stepsAria}>
            {c.request.steps.map((step, index) => (
              <li key={step}>
                <b>{String(index + 1).padStart(2, '0')}</b> {step}
              </li>
            ))}
          </ol>

          <h1>{c.request.title}</h1>
          <p className="lead">{c.request.lead}</p>
        </div>

        <OrderForm
          cartons={cartons}
          onCartonsChange={onCartonsChange}
          onNavigate={onNavigate}
        />
      </div>
    </main>
  )
}
