import { expect, test } from 'vitest'
import { easeToward, wrapAngle } from './motion'

test('wrapAngle brings any angle into (-π, π]', () => {
  for (const a of [0, 3, -3, 20, -20, 50.3, Math.PI, -Math.PI]) {
    const w = wrapAngle(a)
    expect(w).toBeGreaterThan(-Math.PI - 1e-9)
    expect(w).toBeLessThanOrEqual(Math.PI + 1e-9)
    expect(Math.abs(Math.sin(w) - Math.sin(a))).toBeLessThan(1e-9)
    expect(Math.abs(Math.cos(w) - Math.cos(a))).toBeLessThan(1e-9)
  }
})

test('easeToward is frame-rate independent', () => {
  // one 1/30s step ≈ two 1/60s steps
  const a = easeToward(0, 1, 3, 1 / 30)
  const b = easeToward(easeToward(0, 1, 3, 1 / 60), 1, 3, 1 / 60)
  expect(Math.abs(a - b)).toBeLessThan(1e-9)
  expect(easeToward(0, 1, 3, 0)).toBe(0)
})
