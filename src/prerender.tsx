import { renderToString } from 'react-dom/server'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'
import type { Lang, PageId } from './data/site'

/**
 * Renders the full application shell (header, page body, footer) to static HTML
 * at build time. Used by `scripts/seo-prerender.ts` so crawlers and no-JS
 * visitors receive real content inside `#root`, not an empty shell.
 */
export function renderRouteBody(page: PageId, lang: Lang): string {
  return renderToString(
    <LanguageProvider initialLang={lang}>
      <App initialRoute={{ page, section: null, lang }} />
    </LanguageProvider>,
  )
}
