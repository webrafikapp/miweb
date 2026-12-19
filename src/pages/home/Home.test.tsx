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
  expect(
    screen.getByRole('heading', { level: 1, name: 'Sites web et applications sur mesure pour les entreprises, les associations et les particuliers.' }),
  ).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Créer mon site web' })).toHaveAttribute('href', '/webmaster')
  expect(screen.getByRole('link', { name: 'Créer mon application' })).toHaveAttribute('href', '/applications')
})

test('hero has no project row (the projects are shown once, in the services below)', () => {
  renderHome()
  expect(screen.queryByRole('list', { name: 'Projets réalisés' })).toBeNull()
})

test('the team section is the last section of the page, with the founder photo', () => {
  renderHome()
  const team = screen.getByRole('heading', { level: 2, name: 'L’équipe GoWebs, à Al Hoceima.' }).closest('section')!
  expect(within(team).getByAltText('Rafik, fondateur de GoWebs')).toBeInTheDocument()
  const sections = document.querySelectorAll('main section')
  expect(sections.length).toBeGreaterThan(5)
  expect(sections[sections.length - 1]).toBe(team)
})

test('home speaks as a team, not in the first person', () => {
  renderHome()
  const text = document.querySelector('main')?.textContent ?? ''
  expect(text).not.toMatch(/\b(Je|je) (crée|réponds|commence|construis|fais)\b/)
  expect(text).not.toContain('travailler avec moi')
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
  for (const bad of ['Rafik Web Design', '50 projets', 'chef de projet']) {
    expect(text).not.toContain(bad)
  }
})

test('shows the motto, signed by the team', () => {
  renderHome()
  expect(screen.getByLabelText("L'image de votre entreprise, c'est ce qui compte.")).toBeInTheDocument()
  expect(screen.getByText('L’équipe GoWebs')).toBeInTheDocument()
})

test('the four promises are real facts, shown as big numbers', () => {
  renderHome()
  const why = screen.getByRole('heading', { level: 2, name: 'Pourquoi travailler avec nous' }).closest('section')!
  expect(within(why).getAllByRole('listitem')).toHaveLength(4)
  for (const fact of ['dès 3.000 MAD', '< 24 h', '30 jours', '100 %']) {
    expect(within(why).getByText(fact)).toBeInTheDocument()
  }
})
