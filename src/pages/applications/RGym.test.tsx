import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { RGym } from './RGym'

test('R-GYM block shows real screenshots of the app', () => {
  render(<RGym />)
  const shots = screen.getAllByRole('img', { name: /R-GYM/ })
  expect(shots).toHaveLength(3)
  for (const img of shots) {
    expect(img.getAttribute('src')).toMatch(/^\/images\/rgym\/.+\.webp$/)
    expect(img).toHaveAttribute('loading', 'lazy')
  }
  expect(screen.getByText('Captures réelles de l’application.')).toBeInTheDocument()
})
