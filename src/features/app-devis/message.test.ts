import { expect, test } from 'vitest'
import { buildAppDevisMessage } from './message'

test('full request lists type, formats and activity', () => {
  expect(
    buildAppDevisMessage({ type: 'pharmacie', formats: ['ordinateur', 'mobile'], activity: 'Pharmacie à Imzouren' }),
  ).toBe(
    'Bonjour GoWebs, je souhaite un devis pour une application : Pharmacie.\nFormat : Ordinateur, Mobile\nMon activité : Pharmacie à Imzouren',
  )
})

test('blank activity and no format are left out', () => {
  expect(buildAppDevisMessage({ type: 'autre', formats: [], activity: '  ' })).toBe(
    'Bonjour GoWebs, je souhaite un devis pour une application : Autre.',
  )
})

test('activity is trimmed and capped at 300 characters', () => {
  const msg = buildAppDevisMessage({ type: 'gym', formats: [], activity: '  ' + 'x'.repeat(400) })
  expect(msg).toBe(`Bonjour GoWebs, je souhaite un devis pour une application : Salle de sport (R-GYM).\nMon activité : ${'x'.repeat(300)}`)
})
