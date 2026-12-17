import { GREETING } from '../../lib/links'

export type AppType = 'gym' | 'pharmacie' | 'pointDeVente' | 'restaurant' | 'entreprise' | 'webMobile' | 'autre'
export type AppFormat = 'ordinateur' | 'web' | 'mobile'

export const APP_TYPES: { id: AppType; label: string }[] = [
  { id: 'gym', label: 'Salle de sport (R-GYM)' },
  { id: 'pharmacie', label: 'Pharmacie' },
  { id: 'pointDeVente', label: 'Point de vente & stock' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'entreprise', label: 'Gestion d’entreprise' },
  { id: 'webMobile', label: 'Application web ou mobile' },
  { id: 'autre', label: 'Autre' },
]

export const APP_FORMATS: { id: AppFormat; label: string }[] = [
  { id: 'ordinateur', label: 'Ordinateur' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
]

export const ACTIVITY_MAX = 300

export function buildAppDevisMessage(input: { type: AppType; formats: AppFormat[]; activity: string }): string {
  const type = APP_TYPES.find((t) => t.id === input.type)?.label ?? 'Autre'
  const lines = [`${GREETING}, je souhaite un devis pour une application : ${type}.`]
  const formats = APP_FORMATS.filter((f) => input.formats.includes(f.id)).map((f) => f.label)
  if (formats.length) lines.push(`Format : ${formats.join(', ')}`)
  const activity = input.activity.trim().slice(0, ACTIVITY_MAX)
  if (activity) lines.push(`Mon activité : ${activity}`)
  return lines.join('\n')
}
