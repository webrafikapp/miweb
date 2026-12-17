import { expect, test } from 'vitest'
import { getQuality } from './quality'

test('phones get the light version', () => {
  expect(getQuality({ width: 390, cores: 8, reducedMotion: false })).toEqual({
    count: 12000,
    bloom: 0,
    pixelRatio: 1,
    animate: true,
  })
})

test('weak CPUs get the light version even on desktop', () => {
  expect(getQuality({ width: 1440, cores: 4, reducedMotion: false }).count).toBe(12000)
})

test('desktop gets the full galaxy', () => {
  expect(getQuality({ width: 1440, cores: 8, reducedMotion: false })).toEqual({
    count: 40000,
    bloom: 0.85,
    pixelRatio: 2,
    animate: true,
  })
})

test('reduced motion disables animation', () => {
  expect(getQuality({ width: 1440, cores: 8, reducedMotion: true }).animate).toBe(false)
})
