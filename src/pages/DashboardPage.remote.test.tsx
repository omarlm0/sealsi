import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('dashboard with Supabase configured', () => {
  it('shows the team login gate instead of the request list', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_SUPABASE_URL', 'https://demo.supabase.co')
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'anon-key')

    const { DashboardPage } = await import('./DashboardPage')
    const { LanguageProvider } = await import('../i18n/LanguageContext')
    const { COPY } = await import('../i18n/copy')
    const html = renderToStaticMarkup(
      <LanguageProvider initialLang="fr">
        <DashboardPage onNavigate={() => {}} />
      </LanguageProvider>,
    )

    expect(html).toContain(COPY.fr.dashboard.loginTitle)
    expect(html).toContain(COPY.fr.dashboard.loginLead)
    expect(html).toContain('type="password"')
    expect(html).not.toContain(COPY.fr.dashboard.title)
  })
})
