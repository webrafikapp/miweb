import { fr } from '../../content/fr'

export type ProjectType = 'site' | 'application' | 'rgym' | 'autre'

export interface ContactInput {
  nom: string
  telephone: string
  type: ProjectType
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

// Moroccan mobile/landline: 0X…, +212X… or 00212X… with X in 5-7, then 8 digits.
const PHONE = /^(?:\+212|00212|0)[5-7]\d{8}$/

export function validateContact(i: ContactInput): ContactErrors {
  const e: ContactErrors = {}
  const errs = fr.contact.form.errors
  if (!i.nom.trim()) e.nom = errs.nom
  const tel = i.telephone.replace(/[\s.\-()]/g, '')
  if (tel && !PHONE.test(tel)) e.telephone = errs.telephone
  if (!i.message.trim()) e.message = errs.message
  return e
}
