import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { waLink } from '../../lib/links'

type Variant = 'primary' | 'link' | 'whatsapp' | 'light'

const styles: Record<Variant, string> = {
  primary:
    'min-h-11 rounded-full bg-blue px-5 py-3 text-white transition-colors duration-200 hover:bg-blue-dark',
  link: 'min-h-11 py-3 text-ink underline decoration-2 underline-offset-[7px] decoration-ink transition-colors hover:decoration-blue',
  whatsapp:
    'min-h-11 rounded-full bg-ink px-5 py-3 text-white transition-colors duration-200 hover:bg-[#26272b]',
  light: 'min-h-11 rounded-full bg-white px-5 py-3 text-ink transition-colors duration-200 hover:bg-[#eef1fe]',
}

const base = 'inline-flex items-center justify-center gap-2.5 text-[15px] font-semibold'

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
