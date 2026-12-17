import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, test } from 'vitest'
import App from '../../App'
import { SITE } from '../../config/site'
import { fr } from '../../content/fr'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe.each(['/', '/webmaster', '/applications', '/contact'])('layout on %s', (path) => {
  test('has the main navigation and a WhatsApp link', () => {
    renderAt(path)
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    for (const name of ['Accueil', 'Webmaster', 'Applications', 'Contact']) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument()
    }
    const wa = screen.getAllByRole('link', { name: /whatsapp/i })
    expect(wa.some((a) => a.getAttribute('href')?.startsWith('https://wa.me/212639083315'))).toBe(true)
  })
})

test('unknown path shows the 404 page with a link home', () => {
  renderAt('/nimporte')
  expect(screen.getByRole('heading', { level: 1, name: fr.notFound.title })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: fr.notFound.cta })).toHaveAttribute('href', '/')
})

test('floating WhatsApp button shows on home, not on contact', () => {
  renderAt('/')
  expect(screen.getByRole('link', { name: 'Écrire sur WhatsApp' })).toBeInTheDocument()
})

test('floating WhatsApp button is hidden on contact', () => {
  renderAt('/contact')
  expect(screen.queryByRole('link', { name: 'Écrire sur WhatsApp' })).toBeNull()
})

test('footer shows phone and email', () => {
  renderAt('/')
  const footer = screen.getByRole('contentinfo')
  expect(footer.textContent).toContain('+212 639 083 315')
  expect(footer.textContent).toContain(SITE.email)
})

test('document title follows the route', async () => {
  renderAt('/webmaster')
  await waitFor(() => expect(document.title).toBe(fr.seo.webmaster.title))
})

test('mobile menu toggles and closes with Escape', () => {
  renderAt('/')
  const btn = screen.getByRole('button', { name: 'Menu' })
  expect(btn).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(btn)
  expect(btn).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(btn).toHaveAttribute('aria-expanded', 'false')
})

test('each page declares its own canonical URL', async () => {
  renderAt('/webmaster')
  await waitFor(() =>
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://gowebs.site/webmaster'),
  )
  expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe('https://gowebs.site/webmaster')
})

test('404 page asks search engines not to index it', async () => {
  renderAt('/nimporte')
  await waitFor(() => expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex'))
})

test('normal pages are indexable', async () => {
  renderAt('/contact')
  await waitFor(() => expect(document.title).toBe(fr.seo.contact.title))
  expect(document.querySelector('meta[name="robots"]')).toBeNull()
})

test('mobile menu panel lives outside the blurred header so it can cover the whole screen', () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
  const panel = document.getElementById('menu-mobile')
  expect(panel).not.toBeNull()
  expect(panel!.closest('header')).toBeNull()
})
