import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { WhatsAppIcon } from '../icons'
import { waLink } from '../../lib/links'

type Variant = 'primary' | 'ghost' | 'whatsapp'

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-brand text-white shadow-[0_8px_30px_-8px_rgba(139,92,246,.6)] hover:shadow-[0_10px_40px_-6px_rgba(139,92,246,.75)]',
  ghost: 'border border-line bg-night/40 text-text backdrop-blur hover:border-violet/60 hover:bg-surface',
  whatsapp: 'bg-whatsapp text-whatsapp-ink hover:brightness-105',
}

const baseCls =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold transition-[box-shadow,background-color,border-color,filter] duration-200'

interface Common {
  variant?: Variant
  className?: string
  children: ReactNode
}

export function ButtonLink({ to, variant = 'primary', className = '', children }: Common & { to: string }) {
  return (
    <Link to={to} className={`${baseCls} ${styles[variant]} ${className}`}>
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
      className={`${baseCls} ${styles[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export function WhatsAppButton({
  message,
  label = 'WhatsApp',
  className = '',
}: {
  message?: string
  label?: string
  className?: string
}) {
  return (
    <ButtonA href={waLink(message)} variant="whatsapp" className={className}>
      <WhatsAppIcon width={20} height={20} />
      {label}
    </ButtonA>
  )
}

export const buttonClasses = (variant: Variant = 'primary') => `${baseCls} ${styles[variant]}`
