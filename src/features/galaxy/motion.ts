/** Brings an angle into (-π, π] so easing never unwinds several full turns. */
export function wrapAngle(a: number): number {
  const t = Math.PI * 2
  let w = ((a % t) + t) % t
  if (w > Math.PI) w -= t
  return w
}

/** Exponential ease toward `target` at `rate` per second, independent of frame rate. */
export function easeToward(current: number, target: number, rate: number, dt: number): number {
  return target + (current - target) * Math.exp(-rate * dt)
}
