import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'
import { FaqPage } from './pages/FaqPage'
import { RequestPage } from './pages/RequestPage'
import { ResellersPage } from './pages/ResellersPage'
import { ProfessionalsPage } from './pages/ProfessionalsPage'
import { InfoRequestPage } from './pages/InfoRequestPage'
import { LegalPage } from './pages/LegalPage'
import { ContactPage } from './pages/ContactPage'
import { DashboardPage } from './pages/DashboardPage'
import { NotFoundPage } from './pages/NotFoundPage'
import {
  href,
  isLegalPage,
  parseLocation,
} from './data/site'
import type { Lang, PageId, Route } from './data/site'
import { buildRouteMeta } from './seo/meta'
import { readCartons, writeCartons } from './lib/cart'
import { useLanguage } from './i18n/LanguageContext'

function setMeta(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector)
  if (element) element.setAttribute('content', content)
}

function setLink(selector: string, value: string) {
  const element = document.querySelector<HTMLLinkElement>(selector)
  if (element) element.setAttribute('href', value)
}

function setLocalizedLink(selector: string, lang: Lang | 'x-default', value: string) {
  const element = document.querySelector<HTMLLinkElement>(selector)
  if (!element) return
  element.setAttribute('href', value)
  element.setAttribute('hreflang', lang)
}

/**
 * Runs after the active page has committed, scrolling to the requested anchor
 * or back to the top on route changes.
 */
function RouteScroll({ page, section }: { page: PageId; section?: string }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (section) {
        document.getElementById(section)?.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [page, section])

  return null
}

type AppProps = {
  /** Fixed route used by the build-time prerenderer; the browser reads the URL. */
  initialRoute?: Route
}

export function App({ initialRoute }: AppProps = {}) {
  const { c, lang, setLang, hrefFor } = useLanguage()
  const [route, setRoute] = useState<Route>(
    () =>
      initialRoute ??
      parseLocation(typeof window === 'undefined' ? { pathname: '/', hash: '' } : window.location),
  )
  const [cartons, setCartons] = useState(() => readCartons())

  const updateCartons = useCallback((next: number) => {
    setCartons(next)
    writeCartons(next)
  }, [])

  const navigate = useCallback(
    (page: PageId, section?: string) => {
      const nextUrl = hrefFor(page, section)
      const currentUrl = `${window.location.pathname}${window.location.hash}`
      if (currentUrl === nextUrl) {
        if (section) {
          document.getElementById(section)?.scrollIntoView({ block: 'start' })
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' })
        }
        return
      }
      window.history.pushState(null, '', nextUrl)
      setRoute(parseLocation(window.location))
    },
    [hrefFor],
  )

  useEffect(() => {
    const onLocationChange = () => setRoute(parseLocation(window.location))
    window.addEventListener('popstate', onLocationChange)
    window.addEventListener('hashchange', onLocationChange)
    return () => {
      window.removeEventListener('popstate', onLocationChange)
      window.removeEventListener('hashchange', onLocationChange)
    }
  }, [])

  /**
   * Back/forward can land on the other language version. The URL wins, so the
   * active copy follows the address bar without adding history entries.
   */
  useEffect(() => {
    const urlLang = parseLocation(window.location).lang
    if (urlLang !== lang) setLang(urlLang)
  }, [route, lang, setLang])

  useEffect(() => {
    const meta = buildRouteMeta(route.page, lang, window.location.pathname)
    document.title = meta.title
    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
    setMeta('meta[property="og:locale"]', meta.ogLocale)
    setMeta('meta[property="og:locale:alternate"]', meta.ogLocaleAlternate)
    setMeta('meta[property="og:image:alt"]', c.common.packshotAlt)
    setMeta('meta[name="twitter:title"]', meta.title)
    setMeta('meta[name="twitter:description"]', meta.description)
    setMeta('meta[name="twitter:image:alt"]', c.common.packshotAlt)

    setLink('link[rel="canonical"]', meta.canonical)
    setMeta('meta[property="og:url"]', meta.canonical)
    setMeta('meta[name="robots"]', meta.robots)
    setLocalizedLink('link[rel="alternate"][hreflang="fr"]', 'fr', meta.alternates.fr)
    setLocalizedLink('link[rel="alternate"][hreflang="ar"]', 'ar', meta.alternates.ar)
    setLocalizedLink(
      'link[rel="alternate"][hreflang="x-default"]',
      'x-default',
      meta.alternates.xDefault,
    )

    const schema = document.getElementById('site-schema')
    if (schema) schema.textContent = JSON.stringify(meta.schema)
  }, [route.page, c.common.packshotAlt, lang])

  /**
   * The old two-step flow (`/selection` → `/demande`) now lives on a single
   * request page. Keep the old URL as a client-side redirect for bookmarks.
   */
  useEffect(() => {
    if (route.page !== 'selection') return
    window.history.replaceState(null, '', href('demande', undefined, route.lang))
    setRoute({ page: 'demande', section: route.section, lang: route.lang })
  }, [route.page, route.section, route.lang])

  const renderPage = () => {
    if (isLegalPage(route.page)) {
      return <LegalPage page={route.page} onNavigate={navigate} />
    }

    switch (route.page) {
      case 'produit':
        return <ProductPage onNavigate={navigate} />
      case 'faq':
        return <FaqPage onNavigate={navigate} />
      case 'selection':
      case 'demande':
        return (
          <RequestPage
            cartons={cartons}
            onCartonsChange={updateCartons}
            onNavigate={navigate}
          />
        )
      case 'revendeurs':
        return (
          <ResellersPage
            cartons={cartons}
            onCartonsChange={updateCartons}
            onNavigate={navigate}
          />
        )
      case 'professionnels':
        return (
          <ProfessionalsPage
            cartons={cartons}
            onCartonsChange={updateCartons}
            onNavigate={navigate}
          />
        )
      case 'professionnels-infos':
        return <InfoRequestPage audience="professional" onNavigate={navigate} />
      case 'revendeurs-infos':
        return <InfoRequestPage audience="reseller" onNavigate={navigate} />
      case 'contact':
        return <ContactPage onNavigate={navigate} />
      case 'dashboard':
        return <DashboardPage onNavigate={navigate} />
      case 'introuvable':
        return <NotFoundPage onNavigate={navigate} />
      case 'accueil':
      default:
        return <HomePage onNavigate={navigate} />
    }
  }

  return (
    <div className="site-shell">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        {c.skipLink}
      </a>

      <Header
        page={route.page}
        dark={route.page === 'accueil'}
        onNavigate={navigate}
      />

      <RouteScroll page={route.page} section={route.section ?? undefined} />
      {renderPage()}

      <Footer onNavigate={navigate} />
    </div>
  )
}

export default App
