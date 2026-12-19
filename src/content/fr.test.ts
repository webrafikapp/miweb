import { expect, test } from 'vitest'
import { fr } from './fr'

test('home uses the studio’s real facts', () => {
  const about = JSON.stringify(fr.home.about)
  expect(about).toContain('plus de 10 ans')
  expect(about).toContain('français, darija et espagnol')
  expect(fr.home.motto).toBe("L'image de votre entreprise, c'est ce qui compte.")
  expect(fr.home.hero.title).toBe('Sites web et applications sur mesure pour les entreprises, les associations et les particuliers.')
})

test('R-GYM is described as already in use, without invented numbers', () => {
  expect(fr.applications.rgym.text).toContain('plusieurs salles de sport')
})

test('no invented claims anywhere in the copy', () => {
  const all = JSON.stringify(fr)
  expect(all).not.toMatch(/\d+\s*(projets|clients)/i)
  // The studio presents itself as a team (owner's decision, 2026-12-19), but no invented roles or rankings.
  expect(all).not.toMatch(/clients satisfaits|chef de projet|leader|n°\s?1/i)
})

test('the About WhatsApp message lives in the text file', () => {
  expect(fr.home.about.message.startsWith('Bonjour GoWebs')).toBe(true)
})
