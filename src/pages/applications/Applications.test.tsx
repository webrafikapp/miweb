import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from '../../App'
import { buildAppDevisMessage } from '../../features/app-devis/message'
import { waLink } from '../../lib/links'

async function renderPage() {
  render(
    <MemoryRouter initialEntries={['/applications']}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
}

test('three example app windows, marked as fictional', async () => {
  await renderPage()
  for (const name of ['R-GYM, salle de sport', 'Pharmacie', 'Point de vente & stock']) {
    expect(screen.getByRole('figure', { name })).toBeInTheDocument()
  }
  expect(screen.getByText('Interfaces fictives, créées pour illustrer ce que nous pouvons réaliser.')).toBeInTheDocument()
})

test('R-GYM demo is requested by email', async () => {
  await renderPage()
  expect(screen.getByRole('link', { name: 'Demander une démo de R-GYM' }).getAttribute('href')).toMatch(
    /^mailto:contact@gowebs\.site\?subject=D%C3%A9mo%20R-GYM/,
  )
})

test('quote request needs a type, then opens WhatsApp with the details', async () => {
  await renderPage()
  const cta = () => screen.getByRole('link', { name: 'Demander le prix sur WhatsApp' })
  expect(cta()).toHaveAttribute('aria-disabled', 'true')
  fireEvent.click(cta())
  expect(screen.getByText('Choisissez un type d’application.')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('radio', { name: 'Pharmacie' }))
  fireEvent.click(screen.getByRole('checkbox', { name: 'Ordinateur' }))
  expect(cta()).toHaveAttribute(
    'href',
    waLink(buildAppDevisMessage({ type: 'pharmacie', formats: ['ordinateur'], activity: '' })),
  )
})

test('no app price in MAD is shown', async () => {
  await renderPage()
  expect(document.body.textContent).not.toMatch(/\d\s?MAD/)
})
