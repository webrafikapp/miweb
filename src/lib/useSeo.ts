import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE } from '../config/site'
import { fr } from '../content/fr'

export type SeoRoute = keyof typeof fr.seo

function upsert<T extends HTMLElement>(selector: string, create: () => T): T {
  let el = document.head.querySelector<T>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

export function useSeo(route: SeoRoute) {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description } = fr.seo[route]
    document.title = title
    const url = SITE.url + (pathname === '/' ? '/' : pathname)
    upsert<HTMLMetaElement>('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = description
    upsert<HTMLLinkElement>('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = url
    const og = upsert<HTMLMetaElement>('meta[property="og:url"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('property', 'og:url')
      return m
    })
    og.content = url
    const robots = document.head.querySelector('meta[name="robots"]')
    if (route === 'notFound') {
      upsert<HTMLMetaElement>('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' })).content = 'noindex'
    } else robots?.remove()
  }, [route, pathname])
}
