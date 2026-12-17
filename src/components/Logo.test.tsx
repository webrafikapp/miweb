import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Logo } from './Logo'
import { buttonClasses } from './ui/Button'

test('logo wordmark reads GoWebs in the display font', () => {
  const { container } = render(<Logo />)
  expect(container.textContent).toBe('GoWebs')
  expect(container.querySelector('.font-display')).not.toBeNull()
})

test('secondary button style is an underlined link', () => {
  expect(buttonClasses('link')).toContain('underline')
})
