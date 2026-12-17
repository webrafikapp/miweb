import { describe, expect, test } from 'vitest'
import { DEFAULT_SELECTION, buildDevisMessage, computeTotal, formatMAD } from './pricing'

describe('computeTotal', () => {
  test('default selection is the 3000 MAD base', () => {
    expect(computeTotal(DEFAULT_SELECTION)).toBe(3000)
  })
  test('blog lowers the base to 2000', () => {
    expect(computeTotal({ ...DEFAULT_SELECTION, type: 'blog' })).toBe(2000)
  })
  test('supplements add up', () => {
    expect(computeTotal({ ...DEFAULT_SELECTION, pages: '6-10', extras: ['multilingue'] })).toBe(6500)
  })
  test('everything selected', () => {
    expect(
      computeTotal({
        type: 'ecommerce',
        pages: '20+',
        design: 'premium',
        seo: 'avance',
        extras: ['multilingue', 'reservation', 'membre'],
      }),
    ).toBe(29000)
  })
  test('duplicate extras are counted once', () => {
    expect(computeTotal({ ...DEFAULT_SELECTION, extras: ['membre', 'membre'] })).toBe(6000)
  })
})

describe('formatMAD', () => {
  test('groups thousands with non-breaking spaces', () => {
    expect(formatMAD(6500)).toBe('6\u00a0500\u00a0MAD')
    expect(formatMAD(31000)).toBe('31\u00a0000\u00a0MAD')
    expect(formatMAD(500)).toBe('500\u00a0MAD')
  })
})

describe('buildDevisMessage', () => {
  test('lists every choice and the estimate', () => {
    expect(buildDevisMessage({ ...DEFAULT_SELECTION, pages: '6-10', extras: ['multilingue'] })).toBe(
      'Bonjour GoWebs, je souhaite un devis pour un site web.\nType : Site vitrine\nPages : 6 à 10 pages\nDesign : Template adapté\nSEO : SEO basique\nOptions : Site multilingue\nEstimation : 6\u00a0500\u00a0MAD',
    )
  })
  test('says Aucune when no extras', () => {
    expect(buildDevisMessage(DEFAULT_SELECTION)).toContain('Options : Aucune')
  })
})
