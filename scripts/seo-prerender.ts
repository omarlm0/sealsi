import fs from 'node:fs'
import path from 'node:path'
import {
  INDEXABLE_PAGES,
  LANGS,
  PRERENDER_ONLY_PAGES,
  buildRouteMeta,
  renderHeadTags,
  routeOutputPath,
} from '../src/seo/meta.ts'
import type { RouteMeta } from '../src/seo/meta.ts'
import { LEGAL } from '../src/config/company.ts'
import { renderRouteBody } from '../src/prerender.tsx'

/**
 * Legal fields that still hold an `[À COMPLÉTER]` marker. The site must not go
 * live with these, so the build reports them. Set SEALSI_STRICT_LEGAL=1 to turn
 * the warning into a build failure (useful in the production CI job).
 */
function pendingLegalFields(): string[] {
  return Object.entries(LEGAL)
    .filter(([, value]) => String(value).includes('À COMPLÉTER'))
    .map(([key]) => `LEGAL.${key}`)
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Builds the sitemap directly from INDEXABLE_PAGES so adding a route in the
 * metadata module automatically adds both language variants and their
 * hreflang alternates. No manual URLs or lastmod dates are maintained.
 */
function buildSitemap(): string {
  const urls: string[] = []

  for (const page of INDEXABLE_PAGES) {
    for (const lang of LANGS) {
      const meta = buildRouteMeta(page, lang)
      urls.push(
        [
          '  <url>',
          `    <loc>${escapeXml(meta.canonical)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="fr" href="${escapeXml(meta.alternates.fr)}" />`,
          `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(meta.alternates.ar)}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(meta.alternates.xDefault)}" />`,
          '  </url>',
        ].join('\n'),
      )
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

/**
 * Build-time HTML prerenderer.
 *
 * Every public route gets its own static HTML file with the right title,
 * description, canonical, hreflang, Open Graph tags, JSON-LD and prerendered
 * body markup inside `#root`. Hosts then serve real files (and a real 404)
 * instead of rewriting every URL to the French homepage shell.
 */
export function seoPrerender() {
  let outDir = 'dist'
  let rootDir = process.cwd()

  const inject = (template: string, meta: RouteMeta, bodyHtml: string) => {
    const head = renderHeadTags(meta)
    const withHead = template.replace(
      /<!--\s*seo:start\s*-->[\s\S]*?<!--\s*seo:end\s*-->/,
      `<!-- seo:start -->\n    ${head}\n    <!-- seo:end -->`,
    )
    const withHtmlAttrs = withHead.replace(
      /<html\b[^>]*>/,
      `<html lang="${meta.inLanguage}" dir="${meta.inLanguage === 'ar' ? 'rtl' : 'ltr'}">`,
    )
    return withHtmlAttrs.replace(
      /<div id="root">\s*<\/div>/,
      `<div id="root">${bodyHtml}</div>`,
    )
  }

  const write = (relativePath: string, html: string) => {
    const target = path.join(outDir, relativePath)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, html)
  }

  return {
    name: 'sealsi-seo-prerender',
    apply: 'build',
    configResolved(config: { root: string; build: { outDir: string } }) {
      rootDir = path.resolve(config.root)
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const templatePath = path.join(outDir, 'index.html')
      if (!fs.existsSync(templatePath)) {
        throw new Error(`Prerender template missing: ${templatePath}`)
      }
      const template = fs.readFileSync(templatePath, 'utf8')

      const prerenderPages = [...INDEXABLE_PAGES, ...PRERENDER_ONLY_PAGES]
      for (const lang of LANGS) {
        for (const page of prerenderPages) {
          const meta = buildRouteMeta(page, lang)
          const body = renderRouteBody(page, lang)
          write(routeOutputPath(page, lang), inject(template, meta, body))
        }
      }

      const notFound = buildRouteMeta('introuvable', 'fr', '/404')
      write('404.html', inject(template, notFound, renderRouteBody('introuvable', 'fr')))

      const sitemap = buildSitemap()
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
      const publicDir = path.join(rootDir, 'public')
      if (fs.existsSync(publicDir)) {
        writeSitemapSource(path.join(publicDir, 'sitemap.xml'), sitemap)
      }

      const pending = pendingLegalFields()
      if (pending.length > 0) {
        const message =
          `${pending.length} legal field(s) still contain "[À COMPLÉTER]": ${pending.join(', ')}. ` +
          'Fill src/config/company.ts before launch.'
        if (process.env.SEALSI_STRICT_LEGAL === '1') {
          throw new Error(message)
        }
        // Written to stdout: a warning on stderr makes PowerShell report the
        // whole build as failed when output is redirected.
        console.log(`\n  ! ${message}`)
      }

      console.log(
        `\n  prerendered ${(INDEXABLE_PAGES.length + PRERENDER_ONLY_PAGES.length) * LANGS.length} routes + 404.html in ${outDir}`,
      )
    },
  }
}

function writeSitemapSource(target: string, sitemap: string) {
  fs.writeFileSync(target, sitemap)
}
