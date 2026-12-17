import { SITE } from '../config/site'

export const GREETING = 'Bonjour GoWebs'

export function waLink(text?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export function mailtoLink(subject: string, body?: string): string {
  let href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`
  if (body) href += `&body=${encodeURIComponent(body)}`
  return href
}
