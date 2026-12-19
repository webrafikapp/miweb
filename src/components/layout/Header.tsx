import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SITE } from '../../config/site'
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
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // The whole site is dark (DESIGN.md): transparent at the top, frosted onyx once scrolled.
  const onDark = !open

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
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[border-color,background-color] duration-300 ${
          open
            ? 'border-b border-line bg-paper'
            : onDark
              ? scrolled
                ? 'border-b border-transparent bg-onyx/75 backdrop-blur-xl'
                : 'border-b border-transparent bg-transparent'
              : scrolled
                ? 'border-b border-line bg-paper/90 backdrop-blur-md'
                : 'border-b border-transparent bg-paper/90 backdrop-blur-md'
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
            <Logo onDark={onDark} />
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
                        onDark
                          ? isActive
                            ? 'text-ivory underline decoration-ivory decoration-1 underline-offset-[8px]'
                            : 'text-ash hover:text-ivory'
                          : isActive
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
              className={`hidden items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition-colors sm:inline-flex ${
                onDark ? 'bg-orange hover:bg-orange-light' : 'bg-ink hover:bg-[#26272b]'
              }`}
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
              className={`-mr-2 inline-flex h-12 w-12 items-center justify-center md:hidden ${onDark ? 'text-white' : 'text-ink'}`}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered in <body>, not inside the header: the header's backdrop blur would otherwise
          become the containing block of this fixed panel and trap it in 64px. */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              id="menu-mobile"
              ref={panelRef}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease: [0.2, 0.8, 0.2, 1] } }}
              exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.14 } }}
              className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-paper px-5 pt-20 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-9 md:hidden"
            >
              <nav aria-label="Navigation mobile">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to} className="border-b border-line">
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `flex min-h-16 items-center justify-between py-4 font-display text-[30px] font-extrabold leading-none ${
                            isActive ? 'text-ivory' : 'text-ash'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {item.label}
                            {isActive && <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-orange" />}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-10">
                <p className="text-[14px] text-muted">{fr.footer.location}</p>
                <a href={`mailto:${SITE.email}`} className="mt-1 block text-[16px] text-ink underline underline-offset-4">
                  {SITE.email}
                </a>
                <a
                  href={waLink(GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink text-[16px] font-semibold text-white"
                >
                  <WaDot />
                  {fr.nav.whatsapp} {SITE.whatsappDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
