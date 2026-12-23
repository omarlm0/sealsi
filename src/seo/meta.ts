import { CONTACT, SITE, absoluteUrl } from '../config/company.ts'
import { COPY } from '../i18n/copy.ts'
import { PRODUCT, href, withLang } from '../data/site.ts'
import type { Lang, PageId } from '../data/site.ts'

/**
 * Route metadata shared by the runtime (`App.tsx`) and the build-time
 * prerenderer (`scripts/seo-prerender.ts`). Keeping one builder guarantees that
 * what crawlers see in the static HTML matches what React applies on navigation.
 */

export const INDEXABLE_PAGES: readonly PageId[] = [
  'accueil',
  'demande',
  'revendeurs',
  'professionnels',
  'professionnels-infos',
  'revendeurs-infos',
  'contact',
  'mentions-legales',
  'confidentialite',
  'conditions-de-vente',
]

/** Routes that get a static HTML file but stay out of the sitemap. */
export const PRERENDER_ONLY_PAGES: readonly PageId[] = ['dashboard']

export const LANGS: readonly Lang[] = ['fr', 'ar']

export type RouteMeta = {
  page: PageId
  lang: Lang
  title: string
  description: string
  canonical: string
  robots: string
  inLanguage: 'fr' | 'ar'
  ogLocale: string
  ogLocaleAlternate: string
  alternates: { fr: string; ar: string; xDefault: string }
  schema: Record<string, unknown>
}

function isCommercialPage(page: PageId): boolean {
  return (
    page === 'accueil' ||
    page === 'demande' ||
    page === 'selection' ||
    page === 'revendeurs' ||
    page === 'professionnels' ||
    page === 'professionnels-infos' ||
    page === 'revendeurs-infos'
  )
}

export function buildSchema(
  page: PageId,
  lang: Lang,
  description: string,
  canonical: string,
): Record<string, unknown> {
  const inLanguage = lang === 'ar' ? 'ar' : 'fr'
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: absoluteUrl('/assets/sealsi-logo-navy.png'),
      email: CONTACT.email,
      telephone: CONTACT.phoneDisplay,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: CONTACT.phoneDisplay,
          contactType: 'sales',
          availableLanguage: ['fr', 'ar'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: absoluteUrl(href('accueil', undefined, lang)),
      name: SITE.name,
      inLanguage,
      publisher: { '@id': `${SITE.url}/#organization` },
    },
  ]

  if (isCommercialPage(page)) {
    graph.push({
      '@type': 'Product',
      '@id': `${SITE.url}/#product`,
      name: `${SITE.name} ${PRODUCT.name} ${PRODUCT.volumeL} L`,
      brand: { '@type': 'Brand', name: SITE.name },
      sku: PRODUCT.sku,
      description,
      image: absoluteUrl('/assets/sealsi-oceanic-packshot.webp'),
      url: canonical,
      category: lang === 'ar' ? 'سائل غسيل' : 'Lessive liquide',
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Volume', value: `${PRODUCT.volumeL} L` },
        {
          '@type': 'PropertyValue',
          name: lang === 'ar' ? 'زجاجات لكل كرتونة' : 'Bouteilles par carton',
          value: String(PRODUCT.bottlesPerCarton),
        },
        {
          '@type': 'PropertyValue',
          name: lang === 'ar' ? 'لترات لكل كرتونة' : 'Litres par carton',
          value: `${PRODUCT.litresPerCarton} L`,
        },
      ],
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function buildRouteMeta(
  page: PageId,
  lang: Lang,
  currentPath = href(page, undefined, lang),
): RouteMeta {
  const copy = COPY[lang]
  const pageCopy = copy.meta[page] ?? copy.meta.introuvable
  const indexable =
    page !== 'introuvable' &&
    page !== 'selection' &&
    !PRERENDER_ONLY_PAGES.includes(page)
  const canonicalPath = indexable
    ? href(page, undefined, lang)
    : page === 'selection'
      ? href('demande', undefined, lang)
      : href(page, undefined, lang)
  const canonical = absoluteUrl(canonicalPath)
  const alternateFr = indexable
    ? absoluteUrl(href(page, undefined, 'fr'))
    : absoluteUrl(currentPath)
  const alternateAr = indexable
    ? absoluteUrl(href(page, undefined, 'ar'))
    : absoluteUrl(withLang(currentPath, 'ar'))

  return {
    page,
    lang,
    title: pageCopy.title,
    description: pageCopy.description,
    canonical,
    robots: indexable ? 'index, follow' : 'noindex, follow',
    inLanguage: lang === 'ar' ? 'ar' : 'fr',
    ogLocale: lang === 'ar' ? 'ar_MA' : 'fr_FR',
    ogLocaleAlternate: lang === 'ar' ? 'fr_FR' : 'ar_MA',
    alternates: { fr: alternateFr, ar: alternateAr, xDefault: alternateFr },
    schema: buildSchema(page, lang, pageCopy.description, canonical),
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

/** Static head block injected by the prerenderer and used as the dev fallback. */
export function renderHeadTags(meta: RouteMeta): string {
  const copy = COPY[meta.lang]
  const image = absoluteUrl(SITE.ogImage)
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `<link rel="alternate" hreflang="fr" href="${escapeHtml(meta.alternates.fr)}" />`,
    `<link rel="alternate" hreflang="ar" href="${escapeHtml(meta.alternates.ar)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.alternates.xDefault)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${meta.ogLocaleAlternate}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(copy.common.packshotAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(copy.common.packshotAlt)}" />`,
    `<script type="application/ld+json" id="site-schema">${escapeJsonLd(meta.schema)}</script>`,
  ]
  return tags.join('\n    ')
}

/** Path (without leading slash) where the prerenderer writes the route. */
export function routeOutputPath(page: PageId, lang: Lang): string {
  const path = href(page, undefined, lang)
  return path === '/' ? 'index.html' : `${path.replace(/^\//, '')}/index.html`
}
