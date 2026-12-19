import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from '../../App'

test('webmaster page shows examples marked as fictional and no urgent option', async () => {
  render(
    <MemoryRouter initialEntries={['/webmaster']}>
      <App />
    </MemoryRouter>,
  )
  expect(await screen.findByRole('heading', { name: 'Exemples de réalisations possibles' })).toBeInTheDocument()
  expect(screen.getByText('Projets fictifs, créés pour illustrer ce que nous pouvons réaliser.')).toBeInTheDocument()
  for (const url of ['dar-nour.ma', 'atlas-boutique.ma', 'riad-tamsamane.ma']) {
    expect(screen.getByText(url)).toBeInTheDocument()
  }
  const text = document.body.textContent ?? ''
  expect(text).not.toMatch(/urgent/i)
  expect(text).toMatch(/non inclus/)
})

test('included list does not promise paid options for free', async () => {
  const { fr } = await import('../../content/fr')
  const included = fr.webmaster.included.items.join(' ')
  expect(included).not.toMatch(/réservation|paiement en ligne/i)
  expect(fr.webmaster.calculator.tranquility).not.toMatch(/un frais/)
})

test('example windows have an accessible name and a touch-friendly hint', async () => {
  render(
    <MemoryRouter initialEntries={['/webmaster']}>
      <App />
    </MemoryRouter>,
  )
  expect(await screen.findByRole('figure', { name: 'Exemple : Restaurant' })).toBeInTheDocument()
  expect(screen.getAllByText(/touchez/).length).toBeGreaterThan(0)
})

test('webmaster page shows my real projects with links, before the fictional examples', async () => {
  render(
    <MemoryRouter initialEntries={['/webmaster']}>
      <App />
    </MemoryRouter>,
  )
  const real = await screen.findByRole('heading', { name: 'Projets réalisés' })
  const fictional = screen.getByRole('heading', { name: 'Exemples de réalisations possibles' })
  expect(real.compareDocumentPosition(fictional) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  expect(screen.getByRole('link', { name: /RocStones/ })).toHaveAttribute('href', 'https://rocstones.ma')
  expect(screen.getByRole('link', { name: /BNT Luxury Cars/ })).toHaveAttribute('href', 'https://www.bnt.ma')
  expect(screen.getByText(/Skinino/)).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /Skinino/ })).toBeNull()
  for (const img of screen.getAllByRole('img', { name: /Capture du site/ })) {
    expect(img).toHaveAttribute('loading', 'lazy')
  }
})

test('unpublished project is shown as coming soon, without a link', async () => {
  render(
    <MemoryRouter initialEntries={['/webmaster']}>
      <App />
    </MemoryRouter>,
  )
  expect(await screen.findByRole('heading', { name: 'AM Atelier' })).toBeInTheDocument()
  expect(screen.getByText('Bientôt en ligne')).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /AM Atelier/ })).toBeNull()
})
