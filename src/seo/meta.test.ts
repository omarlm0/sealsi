import { describe, expect, it } from 'vitest'
import {
  INDEXABLE_PAGES,
  buildRouteMeta,
  renderHeadTags,
  routeOutputPath,
} from './meta'

/**
 * The runtime and the build-time prerenderer share this builder, so these
 * assertions guard both the React head updates and the static HTML crawlers
 * receive.
 */

describe('route metadata', () => {
  it('uses a French canonical and Arabic alternate on the French home', () => {
    const meta = buildRouteMeta('accueil', 'fr')
    expect(meta.canonical).toBe('https://www.sealsi.com/')
    expect(meta.alternates.fr).toBe('https://www.sealsi.com/')
    expect(meta.alternates.ar).toBe('https://www.sealsi.com/ar')
    expect(meta.alternates.xDefault).toBe('https://www.sealsi.com/')
    expect(meta.robots).toBe('index, follow')
    expect(meta.inLanguage).toBe('fr')
    expect(meta.ogLocale).toBe('fr_FR')
  })

  it('uses an Arabic canonical and RTL metadata on /ar', () => {
    const meta = buildRouteMeta('accueil', 'ar')
    expect(meta.canonical).toBe('https://www.sealsi.com/ar')
    expect(meta.alternates.fr).toBe('https://www.sealsi.com/')
    expect(meta.alternates.ar).toBe('https://www.sealsi.com/ar')
    expect(meta.inLanguage).toBe('ar')
    expect(meta.ogLocale).toBe('ar_MA')
    expect(meta.title).toContain('SEALSI')
  })

  it('maps every indexable page to a matching language pair', () => {
    for (const page of INDEXABLE_PAGES) {
      const fr = buildRouteMeta(page, 'fr')
      const ar = buildRouteMeta(page, 'ar')
      expect(fr.alternates.ar).toBe(ar.canonical)
      expect(ar.alternates.fr).toBe(fr.canonical)
      expect(fr.title.length).toBeGreaterThan(0)
      expect(ar.description.length).toBeGreaterThan(0)
    }
  })

  it('marks the selection alias, dashboard and 404 as noindex', () => {
    expect(buildRouteMeta('selection', 'fr').robots).toBe('noindex, follow')
    expect(buildRouteMeta('dashboard', 'fr').robots).toBe('noindex, follow')
    expect(buildRouteMeta('dashboard', 'ar').robots).toBe('noindex, follow')
    expect(buildRouteMeta('introuvable', 'fr', '/404').robots).toBe('noindex, follow')
  })

  it('emits a product graph on commercial pages and not on legal pages', () => {
    const graphOf = (page: Parameters<typeof buildRouteMeta>[0]) => {
      const schema = buildRouteMeta(page, 'fr').schema as {
        '@graph': Array<{ '@type': string; [key: string]: unknown }>
      }
      return schema['@graph']
    }
    const types = (page: Parameters<typeof buildRouteMeta>[0]) =>
      graphOf(page).map((node) => node['@type'])
    expect(types('accueil')).toContain('Product')
    expect(types('produit')).toContain('Product')
    expect(types('demande')).toContain('Product')
    expect(types('mentions-legales')).not.toContain('Product')

    const product = graphOf('produit').find((node) => node['@type'] === 'Product')
    expect(product).toBeDefined()
    expect(product).not.toHaveProperty('offers')
    expect(product).not.toHaveProperty('aggregateRating')
    expect(JSON.stringify(product)).toContain('400')
  })

  it('adds FAQPage to the FAQ, reseller and professional pages', () => {
    const types = (page: Parameters<typeof buildRouteMeta>[0]) => {
      const meta = buildRouteMeta(page, 'fr')
      const graph = (meta.schema as { '@graph': Array<{ '@type': string }> })['@graph']
      return graph.map((node) => node['@type'])
    }
    expect(types('faq')).toContain('FAQPage')
    expect(types('revendeurs')).toContain('FAQPage')
    expect(types('professionnels')).toContain('FAQPage')
    expect(types('accueil')).not.toContain('FAQPage')
  })

  it('adds BreadcrumbList on subpages but not on the home', () => {
    const types = (page: Parameters<typeof buildRouteMeta>[0]) => {
      const meta = buildRouteMeta(page, 'ar')
      const graph = (meta.schema as { '@graph': Array<{ '@type': string }> })['@graph']
      return graph.map((node) => node['@type'])
    }
    expect(types('accueil')).not.toContain('BreadcrumbList')
    expect(types('produit')).toContain('BreadcrumbList')
    expect(types('faq')).toContain('BreadcrumbList')
    expect(types('revendeurs')).toContain('BreadcrumbList')
  })

  it('omits unconfirmed Organization fields instead of inventing them', () => {
    const meta = buildRouteMeta('accueil', 'fr')
    const graph = (meta.schema as { '@graph': Array<Record<string, unknown>> })['@graph']
    const organization = graph.find((node) => node['@type'] === 'Organization')
    expect(organization).toBeDefined()
    expect(organization).not.toHaveProperty('address')
    expect(organization).not.toHaveProperty('sameAs')
    expect(organization).not.toHaveProperty('areaServed')
  })

  it('renders a complete head block with escaped JSON-LD', () => {
    const html = renderHeadTags(buildRouteMeta('revendeurs', 'ar'))
    expect(html).toContain('<title>')
    expect(html).toContain('hreflang="ar"')
    expect(html).toContain('hreflang="x-default"')
    expect(html).toContain('property="og:url"')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('https://www.sealsi.com/ar/revendeurs')
    // JSON-LD must never allow a literal </script> breakout.
    expect(html).not.toContain('</script><')
  })

  it('writes the home to index.html and the other routes to folders', () => {
    expect(routeOutputPath('accueil', 'fr')).toBe('index.html')
    expect(routeOutputPath('accueil', 'ar')).toBe('ar/index.html')
    expect(routeOutputPath('professionnels-infos', 'ar')).toBe(
      'ar/professionnels/infos/index.html',
    )
    expect(routeOutputPath('produit', 'fr')).toBe('produits/oceanic-scent-5l/index.html')
    expect(routeOutputPath('produit', 'ar')).toBe('ar/produits/oceanic-scent-5l/index.html')
    expect(routeOutputPath('faq', 'ar')).toBe('ar/faq/index.html')
  })
})
