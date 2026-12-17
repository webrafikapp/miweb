import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Accordion } from './Accordion'

const items = [
  { q: 'Question A', a: 'Réponse A' },
  { q: 'Question B', a: 'Réponse B' },
]

test('opens one answer at a time', () => {
  render(<Accordion items={items} />)
  const a = screen.getByRole('button', { name: 'Question A' })
  const b = screen.getByRole('button', { name: 'Question B' })
  expect(a).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(a)
  expect(a).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('Réponse A')).toBeVisible()
  fireEvent.click(b)
  expect(a).toHaveAttribute('aria-expanded', 'false')
  expect(b).toHaveAttribute('aria-expanded', 'true')
})

test('clicking an open question closes it', () => {
  render(<Accordion items={items} />)
  const a = screen.getByRole('button', { name: 'Question A' })
  fireEvent.click(a)
  fireEvent.click(a)
  expect(a).toHaveAttribute('aria-expanded', 'false')
})
