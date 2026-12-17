import { Link } from 'react-router'
import { SITE } from '../../config/site'
import { fr } from '../../content/fr'
import { GREETING, waLink } from '../../lib/links'
import { Logo } from '../Logo'
import { MailIcon, PinIcon, WhatsAppIcon } from '../icons'
import { NAV_ITEMS } from './Header'

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-night px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo animated={false} />
          <p className="mt-4 max-w-xs text-[15px] text-muted">{fr.footer.tagline}</p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-text">{fr.footer.contactTitle}</h2>
          <ul className="space-y-3 text-[15px] text-muted">
            <li>
              <a
                href={waLink(GREETING)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-text"
              >
                <WhatsAppIcon width={18} height={18} className="text-whatsapp" />
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2.5 hover:text-text">
                <MailIcon width={18} height={18} />
                {SITE.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <PinIcon width={18} height={18} />
              {fr.footer.location}
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-text">{fr.footer.pagesTitle}</h2>
          <ul className="space-y-3 text-[15px] text-muted">
            {NAV_ITEMS.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="hover:text-text">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-[1200px] text-[13px] text-muted/70">
        © {new Date().getFullYear()} GoWebs. {fr.footer.rights}
      </p>
    </footer>
  )
}
