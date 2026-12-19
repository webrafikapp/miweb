import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { waLink } from '../../lib/links'

type Variant = 'primary' | 'link' | 'whatsapp' | 'light'

const styles: Record<Variant, string> = {
  // The one primary action of a page: the only orange element (DESIGN.md: accent is CTA-only).
  primary: 'min-h-12 rounded-full bg-orange px-6 py-3 text-white transition-colors duration-200 hover:bg-orange-light',
  link: 'min-h-11 py-3 text-ivory underline decoration-1 underline-offset-[7px] decoration-slate transition-colors hover:decoration-ivory',
  // Secondary actions: ivory outline pill.
  whatsapp: 'min-h-12 rounded-full border border-ivory px-6 py-3 text-ivory transition-colors duration-200 hover:bg-obsidian',
  light: 'min-h-12 rounded-full bg-orange px-6 py-3 text-white transition-colors duration-200 hover:bg-orange-light',
}

const base = 'inline-flex items-center justify-center gap-2.5 text-[16px] font-normal'

export const buttonClasses = (variant: Variant = 'primary') => `${base} ${styles[variant]}`

interface Common {
  variant?: Variant
  className?: string
  children: ReactNode
}

export function ButtonLink({ to, variant = 'primary', className = '', children }: Common & { to: string }) {
  return (
    <Link to={to} className={`${buttonClasses(variant)} ${className}`}>
      {children}
    </Link>
  )
}

export function ButtonA({
  href,
  variant = 'primary',
  className = '',
  children,
  external = true,
}: Common & { href: string; external?: boolean }) {
  return (
    <a
      href={href}
      className={`${buttonClasses(variant)} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

/** Small green dot that marks every WhatsApp action. */
export function WaDot() {
  return <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-whatsapp" />
}

export function WhatsAppButton({
  message,
  label = 'WhatsApp',
  className = '',
  variant = 'whatsapp',
}: {
  message?: string
  label?: string
  className?: string
  variant?: 'whatsapp' | 'light'
}) {
  return (
    <ButtonA href={waLink(message)} variant={variant} className={className}>
      <WaDot />
      {label}
    </ButtonA>
  )
}
