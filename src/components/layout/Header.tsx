import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { fr } from '../../content/fr'
import { GREETING, waLink } from '../../lib/links'
import { Logo } from '../Logo'
import { CloseIcon, MenuIcon, WhatsAppIcon } from '../icons'

export const NAV_ITEMS = [
  { to: '/', label: fr.nav.home },
  { to: '/webmaster', label: fr.nav.webmaster },
  { to: '/applications', label: fr.nav.applications },
  { to: '/contact', label: fr.nav.contact },
] as const

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = [btnRef.current, ...panelRef.current.querySelectorAll<HTMLElement>('a')].filter(
          Boolean,
        ) as HTMLElement[]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-b border-line bg-night/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        {fr.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8 md:h-[72px]">
        <Link to="/" aria-label="GoWebs, accueil" className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={fr.nav.label} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-lg px-3.5 py-2 text-[14px] transition-colors ${
                      isActive ? 'text-text' : 'text-muted hover:text-text'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-gradient-to-r from-cyan to-violet" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-[13px] font-semibold text-whatsapp-ink transition hover:brightness-105 sm:inline-flex"
          >
            <WhatsAppIcon width={16} height={16} />
            {fr.nav.whatsapp}
          </a>
          <button
            ref={btnRef}
            type="button"
            aria-label={fr.nav.menu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-text md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          className="fixed inset-0 top-16 z-40 flex flex-col bg-night/95 px-6 pb-10 pt-6 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Navigation mobile">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block py-5 font-display text-xl ${isActive ? 'text-text' : 'text-muted'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={waLink(GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-4 font-semibold text-whatsapp-ink"
          >
            <WhatsAppIcon width={20} height={20} />
            {fr.nav.whatsapp}
          </a>
        </div>
      )}
    </header>
  )
}
