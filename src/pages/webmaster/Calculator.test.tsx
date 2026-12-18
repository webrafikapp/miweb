import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Calculator } from './Calculator'
import { DEFAULT_SELECTION, buildDevisMessage } from '../../features/calculator/pricing'
import { waLink } from '../../lib/links'

const amount = () => screen.getByTestId('devis-amount').textContent ?? ''

test('starts at the 3 000 MAD base', () => {
  render(<Calculator />)
  expect(amount()).toMatch(/3\s000\sMAD/)
})

test('choosing e-commerce updates the price', () => {
  render(<Calculator />)
  fireEvent.click(screen.getByLabelText(/E-commerce/))
  expect(amount()).toMatch(/8\s000\sMAD/)
})

test('pages and an option add up, and the WhatsApp link carries the details', () => {
  render(<Calculator />)
  fireEvent.click(screen.getByLabelText(/6 à 10 pages/))
  fireEvent.click(screen.getByLabelText(/Site multilingue/))
  expect(amount()).toMatch(/6\s500\sMAD/)
  expect(screen.getByRole('link', { name: 'Discuter de ce devis' })).toHaveAttribute(
    'href',
    waLink(buildDevisMessage({ ...DEFAULT_SELECTION, pages: '6-10', extras: ['multilingue'] })),
  )
})

test('unchecking an option removes it', () => {
  render(<Calculator />)
  const box = screen.getByLabelText(/Espace membre/)
  fireEvent.click(box)
  expect(amount()).toMatch(/6\s000\sMAD/)
  fireEvent.click(box)
  expect(amount()).toMatch(/3\s000\sMAD/)
})

test('states that hosting is not included', () => {
  render(<Calculator />)
  expect(document.body.textContent).toMatch(/hébergement à partir de 400 MAD\/an/i)
})

test('the chosen design option explains what it includes, visible on phones too', () => {
  render(<Calculator />)
  fireEvent.click(screen.getByLabelText(/Design premium/))
  expect(screen.getByText('Animations et interactions avancées')).toBeVisible()
  fireEvent.click(screen.getByLabelText(/SEO avancé/))
  expect(screen.getByText('Recherche, vitesse, schema markup')).toBeVisible()
})

test('site types show their full price, never a minus sign', () => {
  render(<Calculator />)
  const group = screen.getByRole('group', { name: /type/i })
  expect(group.textContent).not.toMatch(/−/)
  expect(group.textContent).toContain('2\u00a0500\u00a0MAD')
  expect(group.textContent).toContain('2\u00a0000\u00a0MAD')
  expect(group.textContent).toContain('8\u00a0000\u00a0MAD')
})
