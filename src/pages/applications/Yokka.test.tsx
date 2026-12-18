import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Yokka } from './Yokka'

test('Yokka block presents the restaurant app with real screenshots and a demo request', () => {
  render(<Yokka />)
  expect(screen.getByRole('heading', { level: 2, name: 'Yokka, la caisse de votre restaurant' })).toBeInTheDocument()
  const shots = screen.getAllByRole('img', { name: /Yokka/ })
  expect(shots).toHaveLength(3)
  for (const img of shots) {
    expect(img.getAttribute('src')).toMatch(/^\/images\/yokka\/.+\.webp$/)
    expect(img).toHaveAttribute('loading', 'lazy')
  }
  expect(screen.getByRole('link', { name: 'Demander une démo de Yokka' }).getAttribute('href')).toMatch(/^mailto:.*Yokka/)
})
