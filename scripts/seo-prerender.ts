import fs from 'node:fs'
import path from 'node:path'
import { INDEXABLE_PAGES, LANGS, PRERENDER_ONLY_PAGES, buildRouteMeta, renderHeadTags, routeOutputPath } from '../src/seo/meta.ts'
import type { RouteMeta } from '../src/seo/meta.ts'
import { LEGAL } from '../src/config/company.ts'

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

/**
 * Build-time metadata prerenderer.
 *
 * The app stays a client-rendered SPA, but every public route gets its own
 * static HTML file with the correct title, description, canonical, hreflang,
 * Open Graph tags and JSON-LD. Hosts then serve real files (and a real 404)
 * instead of rewriting every URL to the French homepage shell.
 */
export function seoPrerender() {
  let outDir = 'dist'

  const inject = (template: string, meta: RouteMeta) => {
    const head = renderHeadTags(meta)
    const withHead = template.replace(
      /<!--\s*seo:start\s*-->[\s\S]*?<!--\s*seo:end\s*-->/,
      `<!-- seo:start -->\n    ${head}\n    <!-- seo:end -->`,
    )
    return withHead.replace(
      /<html\b[^>]*>/,
      `<html lang="${meta.inLanguage}" dir="${meta.inLanguage === 'ar' ? 'rtl' : 'ltr'}">`,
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
          write(routeOutputPath(page, lang), inject(template, meta))
        }
      }

      const notFound = buildRouteMeta('introuvable', 'fr', '/404')
      write('404.html', inject(template, notFound))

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
