import { GREETING } from '../../lib/links'

export type SiteType = 'vitrine' | 'ecommerce' | 'portfolio' | 'blog'
export type Pages = '1-5' | '6-10' | '11-20' | '20+'
export type Design = 'template' | 'surMesure' | 'premium'
export type Seo = 'basique' | 'avance'
export type Extra = 'multilingue' | 'reservation' | 'membre'

export interface Selection {
  type: SiteType
  pages: Pages
  design: Design
  seo: Seo
  extras: Extra[]
}

export interface Option<K extends string> {
  id: K
  label: string
  hint?: string
  delta: number
}

export const BASE_PRICE = 3000

export const DEFAULT_SELECTION: Selection = {
  type: 'vitrine',
  pages: '1-5',
  design: 'template',
  seo: 'basique',
  extras: [],
}

export const OPTIONS = {
  type: [
    { id: 'vitrine', label: 'Site vitrine', hint: 'Présenter votre activité', delta: 0 },
    { id: 'ecommerce', label: 'E-commerce', hint: 'Vendre en ligne', delta: 5000 },
    { id: 'portfolio', label: 'Portfolio', hint: 'Montrer vos réalisations', delta: -500 },
    { id: 'blog', label: 'Blog', hint: 'Publier des articles', delta: -1000 },
  ] as Option<SiteType>[],
  pages: [
    { id: '1-5', label: '1 à 5 pages', delta: 0 },
    { id: '6-10', label: '6 à 10 pages', delta: 1500 },
    { id: '11-20', label: '11 à 20 pages', delta: 3500 },
    { id: '20+', label: 'Plus de 20 pages', delta: 6000 },
  ] as Option<Pages>[],
  design: [
    { id: 'template', label: 'Template adapté', hint: 'Un modèle personnalisé à vos couleurs', delta: 0 },
    { id: 'surMesure', label: 'Design sur mesure', hint: 'Un design unique, créé de zéro', delta: 3000 },
    { id: 'premium', label: 'Design premium', hint: 'Animations et interactions avancées', delta: 6000 },
  ] as Option<Design>[],
  seo: [
    { id: 'basique', label: 'SEO basique', hint: 'Mots-clés et balises essentielles', delta: 0 },
    { id: 'avance', label: 'SEO avancé', hint: 'Recherche, vitesse, schema markup', delta: 2500 },
  ] as Option<Seo>[],
  extras: [
    { id: 'multilingue', label: 'Site multilingue', hint: 'Français, arabe, anglais…', delta: 2000 },
    { id: 'reservation', label: 'Réservation / prise de RDV', delta: 1500 },
    { id: 'membre', label: 'Espace membre / connexion', delta: 3000 },
  ] as Option<Extra>[],
}

function find<K extends string>(list: Option<K>[], id: K): Option<K> {
  const o = list.find((x) => x.id === id)
  if (!o) throw new Error(`Unknown option ${id}`)
  return o
}

export function computeTotal(s: Selection): number {
  const extras = [...new Set(s.extras)]
  return (
    BASE_PRICE +
    find(OPTIONS.type, s.type).delta +
    find(OPTIONS.pages, s.pages).delta +
    find(OPTIONS.design, s.design).delta +
    find(OPTIONS.seo, s.seo).delta +
    extras.reduce((sum, e) => sum + find(OPTIONS.extras, e).delta, 0)
  )
}

const NBSP = '\u00a0'

export function formatMAD(n: number): string {
  const digits = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)
  return `${digits}${NBSP}MAD`
}

export function buildDevisMessage(s: Selection): string {
  const extras = [...new Set(s.extras)].map((e) => find(OPTIONS.extras, e).label)
  return [
    `${GREETING}, je souhaite un devis pour un site web.`,
    `Type : ${find(OPTIONS.type, s.type).label}`,
    `Pages : ${find(OPTIONS.pages, s.pages).label}`,
    `Design : ${find(OPTIONS.design, s.design).label}`,
    `SEO : ${find(OPTIONS.seo, s.seo).label}`,
    `Options : ${extras.length ? extras.join(', ') : 'Aucune'}`,
    `Estimation : ${formatMAD(computeTotal(s))}`,
  ].join('\n')
}
