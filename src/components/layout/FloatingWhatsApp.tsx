import { useLocation } from 'react-router'
import { fr } from '../../content/fr'
import { GREETING, waLink } from '../../lib/links'
import { WhatsAppIcon } from '../icons'

export function FloatingWhatsApp() {
  const { pathname } = useLocation()
  if (pathname === '/contact') return null
  return (
    <a
      href={waLink(GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={fr.floatingWhatsapp}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-ink shadow-[0_10px_30px_-6px_rgba(37,211,102,.55)] transition hover:scale-105"
    >
      <WhatsAppIcon width={28} height={28} />
    </a>
  )
}
