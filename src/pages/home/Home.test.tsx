import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from '../../App'

function renderHome() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
}

test('hero title and the two main calls to action', () => {
  renderHome()
  expect(screen.getByRole('heading', { level: 1, name: 'Je crée des sites web et des applications pour les entreprises, les associations et les particuliers.' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Créer mon site web' })).toHaveAttribute('href', '/webmaster')
  expect(screen.getByRole('link', { name: 'Créer mon application' })).toHaveAttribute('href', '/applications')
})

test('shows the founder photo', () => {
  renderHome()
  expect(screen.getByAltText('Rafik, fondateur de GoWebs')).toBeInTheDocument()
})

test('process is a 3-step ordered list', () => {
  renderHome()
  const list = screen.getByRole('list', { name: 'Comment ça marche' })
  expect(list.tagName).toBe('OL')
  expect(within(list).getAllByRole('listitem')).toHaveLength(3)
})

test('no forbidden claims on the page', () => {
  renderHome()
  const text = document.body.textContent ?? ''
  for (const bad of ['Rafik Web Design', '50 projets', 'équipe', 'chef de projet']) {
    expect(text).not.toContain(bad)
  }
})

test('shows the owner’s motto', () => {
  renderHome()
  expect(screen.getByText("L'image de votre entreprise, c'est ce qui compte.")).toBeInTheDocument()
})

test('home shows a short list of my real projects, linking to the full section on webmaster', async () => {
  renderHome()
  expect(await screen.findByRole('heading', { name: 'Sites que j’ai réalisés' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /RocStones/ })).toHaveAttribute('href', 'https://rocstones.ma')
  expect(screen.getByRole('link', { name: /BNT Luxury Cars/ })).toHaveAttribute('href', 'https://www.bnt.ma')
  expect(screen.getByText('AM Atelier')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Voir les réalisations' })).toHaveAttribute('href', '/webmaster#realisations')
  expect(screen.queryAllByRole('img', { name: /Capture du site/ })).toHaveLength(0)
})
