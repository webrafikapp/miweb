import { useEffect } from 'react'
import { fr } from '../content/fr'

export type SeoRoute = keyof typeof fr.seo

export function useSeo(route: SeoRoute) {
  useEffect(() => {
    const { title, description } = fr.seo[route]
    document.title = title
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [route])
}
