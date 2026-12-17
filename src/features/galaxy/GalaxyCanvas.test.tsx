import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import GalaxyCanvas from './GalaxyCanvas'

test('falls back to a static glow when WebGL is unavailable (jsdom)', () => {
  render(<GalaxyCanvas />)
  expect(screen.getByTestId('galaxy-fallback')).toBeInTheDocument()
})
