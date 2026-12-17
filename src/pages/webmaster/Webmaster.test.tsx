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
  expect(screen.getByText('Projets fictifs, créés pour illustrer ce que je peux réaliser.')).toBeInTheDocument()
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
  expect(screen.getByText(/touchez/)).toBeInTheDocument()
})
