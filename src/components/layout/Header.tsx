import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { fr } from '../../content/fr'
import { GREETING, waLink } from '../../lib/links'
import { Logo } from '../Logo'
import { CloseIcon, MenuIcon } from '../icons'
import { WaDot } from '../ui/Button'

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md transition-[border-color] duration-300 ${
        scrolled || open ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-4 focus:py-2"
      >
        {fr.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-9 md:h-[76px]">
        <Link to="/" aria-label="GoWebs, accueil">
          <Logo />
        </Link>

        <nav aria-label={fr.nav.label} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-[15px] transition-colors ${
                      isActive
                        ? 'text-ink underline decoration-blue decoration-2 underline-offset-[8px]'
                        : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {item.label}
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
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#26272b] sm:inline-flex"
          >
            <WaDot />
            {fr.nav.whatsapp}
          </a>
          <button
            ref={btnRef}
            type="button"
            aria-label={fr.nav.menu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center text-ink md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          className="fixed inset-0 top-16 z-40 flex flex-col bg-paper px-6 pb-10 pt-4 md:hidden"
        >
          <nav aria-label="Navigation mobile">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block py-5 font-display text-[28px] font-extrabold ${isActive ? 'text-blue' : 'text-ink'}`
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
            className="mt-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-ink py-4 font-semibold text-white"
          >
            <WaDot />
            {fr.nav.whatsapp}
          </a>
        </div>
      )}
    </header>
  )
}
