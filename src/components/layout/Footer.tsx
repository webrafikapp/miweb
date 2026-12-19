import { Link } from 'react-router'
import { SITE } from '../../config/site'
import { fr } from '../../content/fr'
import { GREETING, waLink } from '../../lib/links'
import { NAV_ITEMS } from './Header'

export function Footer() {
  return (
    <footer className="border-t border-slate/30 bg-onyx px-5 pb-10 pt-16 text-white sm:px-9">
      <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M50 18 A22 22 0 1 0 54 34 L36 34" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
              <circle cx="32" cy="4" r="3.6" fill="#ff5b1f" />
            </svg>
            <span className="font-display text-[21px] font-extrabold">GoWebs</span>
          </span>
          <p className="mt-4 max-w-xs text-[15px] text-[#b4b6bd]">{fr.footer.tagline}</p>
        </div>
        <div>
          <h2 className="mb-4 text-[14px] text-[#b4b6bd]">{fr.footer.contactTitle}</h2>
          <ul className="text-[15px]">
            <li>
              <a href={waLink(GREETING)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:underline">
                {SITE.email}
              </a>
            </li>
            <li>{fr.footer.location}</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-[14px] text-[#b4b6bd]">{fr.footer.pagesTitle}</h2>
          <ul className="text-[15px]">
            {NAV_ITEMS.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="inline-flex min-h-11 items-center hover:underline">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-[1240px] border-t border-white/15 pt-6 text-[13px] text-[#8d9098]">
        © {new Date().getFullYear()} GoWebs. {fr.footer.rights}
      </p>
    </footer>
  )
}

