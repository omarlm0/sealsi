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
        '@graph': Array<{ '@type': string }>
      }
      return schema['@graph'].map((node) => node['@type'])
    }
    expect(graphOf('accueil')).toContain('Product')
    expect(graphOf('demande')).toContain('Product')
    expect(graphOf('mentions-legales')).not.toContain('Product')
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
  })
})
