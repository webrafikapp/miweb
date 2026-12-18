import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Webmaster from '../../pages/Webmaster'
import Applications from '../../pages/Applications'
import Contact from '../../pages/Contact'

describe('inner page titles animate in like the home title', () => {
  it.each([
    ['Webmaster', Webmaster],
    ['Applications', Applications],
    ['Contact', Contact],
  ])('%s h1 is revealed letter by letter and keeps its accessible name', (_n, Page) => {
    const { container } = render(
      <MemoryRouter>
        <Page />
      </MemoryRouter>,
    )
    const h1 = container.querySelector('h1')!
    expect(h1.querySelectorAll('.split-ch').length).toBeGreaterThan(5)
    expect(screen.getByRole('heading', { level: 1, name: h1.getAttribute('aria-label')! })).toBe(h1)
  })
})
