import { fr } from '../../content/fr'

export type ProjectType = 'site' | 'application' | 'rgym' | 'autre'

export interface ContactInput {
  nom: string
  telephone: string
  type: ProjectType
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

// Moroccan: 0X…, +212X…, 00212X… or 212X… (optional 0 after the country code), X in 5-8, then 8 digits.
const MOROCCO = /^(?:(?:\+|00)?212(?:0)?|0)[5-8]\d{8}$/
// Any other country, international format: +34…, 0031…
const INTERNATIONAL = /^(?:\+|00)[1-9]\d{7,14}$/

export function validateContact(i: ContactInput): ContactErrors {
  const e: ContactErrors = {}
  const errs = fr.contact.form.errors
  if (!i.nom.trim()) e.nom = errs.nom
  const tel = i.telephone.replace(/[\s.\-()]/g, '')
  if (tel && !MOROCCO.test(tel) && !INTERNATIONAL.test(tel)) e.telephone = errs.telephone
  if (!i.message.trim()) e.message = errs.message
  return e
}
