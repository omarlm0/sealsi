import { useEffect, useRef, useState } from 'react'
import { href } from '../data/site'
import type { Lang, PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { Icon } from './Icon'
import { Logo } from './Logo'

type HeaderProps = {
  page: PageId
  dark?: boolean
  onNavigate: (page: PageId, section?: string) => void
}

function LangLink({
  target,
  active,
  first,
  page,
  onSwitch,
}: {
  target: Lang
  active: boolean
  first: boolean
  page: PageId
  onSwitch: (lang: Lang) => void
}) {
  return (
    <>
      {first ? null : (
        <span className="lang-separator" aria-hidden="true">
          /
        </span>
      )}
      <a
        href={href(page, undefined, target)}
        hrefLang={target}
        lang={target}
        aria-current={active ? 'true' : undefined}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          onSwitch(target)
        }}
      >
        {target.toUpperCase()}
      </a>
    </>
  )
}

export function Header({ page, dark = false, onNavigate }: HeaderProps) {
  const { c, lang, setLang, hrefFor } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [page])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const go = (target: PageId, section?: string) => {
    setMenuOpen(false)
    onNavigate(target, section)
  }

  const languageSwitch = (
    <div className="header-language" role="group" aria-label={c.header.languageAria}>
      {(['fr', 'ar'] as const satisfies readonly Lang[]).map((target, index) => (
        <LangLink
          key={target}
          target={target}
          active={lang === target}
          first={index === 0}
          page={page}
          onSwitch={(next) => {
            setMenuOpen(false)
            setLang(next)
          }}
        />
      ))}
    </div>
  )

  return (
    <header className={dark ? 'site-header dark' : 'site-header'}>
      <div className="wrap">
        <a
          href={hrefFor('accueil')}
          className="brand"
          aria-label={c.header.homeAria}
          onClick={(event) => {
            event.preventDefault()
            go('accueil')
          }}
        >
          <Logo variant={dark ? 'white' : 'navy'} />
        </a>

        <nav className="nav" aria-label={c.header.mainNavAria}>
          {c.nav.map((item) => {
            const active = page === item.page && !item.section
            return (
              <a
                key={item.label}
                href={hrefFor(item.page, item.section)}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.page, item.section)
                }}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="header-right">
          {languageSwitch}
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-label={menuOpen ? c.header.closeMenu : c.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          className="mobile-nav open"
          aria-label={c.header.mobileNavAria}
        >
          {c.nav.map((item) => (
            <a
              key={item.label}
              href={hrefFor(item.page, item.section)}
              aria-current={page === item.page && !item.section ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault()
                go(item.page, item.section)
              }}
            >
              {item.label}
            </a>
          ))}
          {languageSwitch}
        </nav>
      ) : null}
    </header>
  )
}
