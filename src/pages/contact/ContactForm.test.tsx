import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { ContactForm } from './ContactForm'
import { buildContactMessage } from '../../features/contact/message'
import { waLink } from '../../lib/links'

afterEach(() => vi.restoreAllMocks())

test('empty submit shows errors next to the fields and opens nothing', () => {
  const open = vi.spyOn(window, 'open').mockImplementation(() => null)
  render(<ContactForm />)
  fireEvent.click(screen.getByRole('button', { name: 'Envoyer sur WhatsApp' }))
  const nom = screen.getByLabelText('Nom')
  expect(nom).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByText('Indiquez votre nom.').id).toBe(nom.getAttribute('aria-describedby'))
  expect(screen.getByText('Écrivez quelques mots sur votre projet.')).toBeInTheDocument()
  expect(open).not.toHaveBeenCalled()
})

test('valid form opens WhatsApp with the formatted message', () => {
  const open = vi.spyOn(window, 'open').mockImplementation(() => null)
  render(<ContactForm />)
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Samir' } })
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Un site pour mon café' } })
  fireEvent.click(screen.getByRole('button', { name: 'Envoyer sur WhatsApp' }))
  expect(open).toHaveBeenCalledWith(
    waLink(buildContactMessage({ nom: 'Samir', telephone: '', type: 'site', message: 'Un site pour mon café' })),
    '_blank',
    'noopener',
  )
})

test('email button opens a mailto with the same message', () => {
  const assign = vi.fn()
  vi.spyOn(window, 'location', 'get').mockReturnValue({ ...window.location, assign } as Location)
  render(<ContactForm />)
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Samir' } })
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Bonjour' } })
  fireEvent.click(screen.getByRole('button', { name: 'Envoyer par email' }))
  expect(assign).toHaveBeenCalledWith(expect.stringMatching(/^mailto:contact@gowebs\.site\?subject=Projet/))
})
