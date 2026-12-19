import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from '../App'
import { Calculator } from './webmaster/Calculator'

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('webmaster services are cards with a heading each, under a section title', async () => {
  at('/webmaster')
  const h = await screen.findByRole('heading', { level: 2, name: 'Un site adapté à votre activité' })
  const section = h.closest('section')!
  const names = within(section).getAllByRole('heading', { level: 3 }).map((e) => e.textContent)
  expect(names).toEqual(['Site vitrine', 'E-commerce', 'Portfolio', 'Blog', 'Réservation', 'Espace membre', 'Multilingue', 'SEO'])
})

test('application types are cards with a heading each, under a section title', async () => {
  at('/applications')
  const h = await screen.findByRole('heading', { level: 2, name: 'Une application pour chaque métier' })
  expect(within(h.closest('section')!).getAllByRole('heading', { level: 3 })).toHaveLength(6)
})

test('practical info on webmaster is grouped under clear headings', async () => {
  at('/webmaster')
  for (const name of ['Inclus dans chaque site', 'Paiement en trois fois', 'Délais et suivi']) {
    expect(await screen.findByRole('heading', { level: 2, name })).toBeInTheDocument()
  }
})

test('home explains why work with us under a heading', async () => {
  at('/')
  expect(await screen.findByRole('heading', { level: 2, name: 'Pourquoi travailler avec nous' })).toBeInTheDocument()
})

test('calculator summary lists what is selected', () => {
  render(<Calculator />)
  const summary = screen.getByRole('list', { name: 'Votre sélection' })
  expect(within(summary).getByText('Site vitrine')).toBeInTheDocument()
  fireEvent.click(screen.getByLabelText(/E-commerce/))
  fireEvent.click(screen.getByLabelText(/Site multilingue/))
  expect(within(summary).getByText('E-commerce')).toBeInTheDocument()
  expect(within(summary).getByText('Site multilingue')).toBeInTheDocument()
  expect(within(summary).queryByText('Site vitrine')).toBeNull()
})
