import { describe, expect, test } from 'vitest'
import { buildContactMessage } from './message'
import { validateContact, type ContactInput } from './validate'

const ok: ContactInput = { nom: 'Samir', telephone: '', type: 'site', message: 'Un site pour mon café' }

describe('validateContact', () => {
  test.each(['06 39 08 33 15', '+212 639083315', '0639083315', '00212639083315', '07-11-22-33-44', '', '+212 (0)6 39 08 33 15', '212639083315', '0808 123456', '+34 612 345 678', '0031 6 12345678'])(
    'accepts phone %j',
    (telephone) => {
      expect(validateContact({ ...ok, telephone })).toEqual({})
    },
  )
  test.each(['abc', '12345', '0939083315', '+12', '06 39 08'])('rejects phone %j', (telephone) => {
    expect(validateContact({ ...ok, telephone }).telephone).toBe('Numéro invalide, exemple : 06 39 08 33 15.')
  })
  test('requires a name and a message', () => {
    expect(validateContact({ ...ok, nom: '  ', message: '' })).toEqual({
      nom: 'Indiquez votre nom.',
      message: 'Écrivez quelques mots sur votre projet.',
    })
  })
})

describe('buildContactMessage', () => {
  test('includes phone when given', () => {
    expect(buildContactMessage({ nom: 'Samir', telephone: '0639083315', type: 'application', message: 'Gestion de stock' })).toBe(
      "Bonjour GoWebs, je m'appelle Samir.\nProjet : Application\nTéléphone : 0639083315\n\nGestion de stock",
    )
  })
  test('omits the phone line when empty', () => {
    expect(buildContactMessage(ok)).toBe("Bonjour GoWebs, je m'appelle Samir.\nProjet : Site web\n\nUn site pour mon café")
  })
})
