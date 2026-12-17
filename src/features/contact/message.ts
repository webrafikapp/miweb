import { fr } from '../../content/fr'
import { GREETING } from '../../lib/links'
import type { ContactInput } from './validate'

export const projectLabel = (t: ContactInput['type']) => fr.contact.form.types[t]

export function buildContactMessage(i: ContactInput): string {
  const lines = [`${GREETING}, je m'appelle ${i.nom.trim()}.`, `Projet : ${projectLabel(i.type)}`]
  if (i.telephone.trim()) lines.push(`Téléphone : ${i.telephone.trim()}`)
  return `${lines.join('\n')}\n\n${i.message.trim()}`
}
