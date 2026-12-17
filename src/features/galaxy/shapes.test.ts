import { expect, test } from 'vitest'
import { buildShapes, pointsFromMask } from './shapes'

test('every shape has count*3 finite coordinates', () => {
  const shapes = buildShapes(1000)
  for (const [name, arr] of Object.entries(shapes)) {
    expect(arr.length, name).toBe(3000)
    expect(arr.every(Number.isFinite), name).toBe(true)
  }
})

test('pointsFromMask places points only on opaque pixels, centred and scaled', () => {
  // 4x2 mask, only pixel (x=3,y=0) is opaque
  const w = 4
  const h = 2
  const alpha = new Uint8ClampedArray(w * h * 4)
  alpha[(0 * w + 3) * 4 + 3] = 255
  const pts = pointsFromMask(alpha, w, h, 50, 0.5, 0, 1)
  for (let i = 0; i < 50; i++) {
    const x = pts[i * 3]
    const y = pts[i * 3 + 1]
    // pixel 3 → (3 - 2) * 0.5 = 0.5 (+ jitter < 1px*scale), y: (1 - 0) * 0.5 = 0.5
    expect(x).toBeGreaterThanOrEqual(0.5)
    expect(x).toBeLessThan(1)
    expect(y).toBeGreaterThan(0)
    expect(y).toBeLessThanOrEqual(0.5)
    expect(pts[i * 3 + 2]).toBe(0)
  }
})

test('pointsFromMask with an empty mask returns zeros instead of NaN', () => {
  const pts = pointsFromMask(new Uint8ClampedArray(16), 2, 2, 10, 1, 0.3, 1)
  expect(pts.every((v) => v === 0)).toBe(true)
})

test('galaxy spiral stays within radius 4 and is flat', () => {
  const g = buildShapes(2000).galaxy
  for (let i = 0; i < 2000; i++) {
    expect(Math.hypot(g[i * 3], g[i * 3 + 2])).toBeLessThan(4)
    expect(Math.abs(g[i * 3 + 1])).toBeLessThan(0.3)
  }
})

test('buildShapesAsync yields between shapes and returns the same shape set', async () => {
  const { buildShapesAsync } = await import('./shapes')
  let yields = 0
  const shapes = await buildShapesAsync(500, () => {
    yields++
    return Promise.resolve()
  })
  expect(Object.keys(shapes).sort()).toEqual(['browser', 'dashboard', 'galaxy', 'logo', 'phone'])
  for (const arr of Object.values(shapes)) expect(arr.length).toBe(1500)
  expect(yields).toBeGreaterThanOrEqual(4)
})
