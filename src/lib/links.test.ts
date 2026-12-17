import { expect, test } from 'vitest'
import { mailtoLink, waLink } from './links'

test('waLink without text links to the number', () => {
  expect(waLink()).toBe('https://wa.me/212639083315')
})

test('waLink encodes accents, symbols and newlines', () => {
  expect(waLink('Bonjour GoWebs, devis & délai ?\nType : #1')).toBe(
    'https://wa.me/212639083315?text=Bonjour%20GoWebs%2C%20devis%20%26%20d%C3%A9lai%20%3F%0AType%20%3A%20%231',
  )
})

test('mailtoLink encodes subject', () => {
  expect(mailtoLink('Démo R-GYM')).toBe('mailto:contact@gowebs.site?subject=D%C3%A9mo%20R-GYM')
})

test('mailtoLink adds an encoded body', () => {
  expect(mailtoLink('A', 'x\ny')).toBe('mailto:contact@gowebs.site?subject=A&body=x%0Ay')
})
