export interface Quality {
  count: number
  bloom: number
  pixelRatio: number
  animate: boolean
}

/** Ink dots on white: no glow anywhere, fewer points on phones and weak CPUs. */
export function getQuality(env: { width: number; cores: number; reducedMotion: boolean }): Quality {
  const light = env.width < 768 || env.cores <= 4
  return {
    count: light ? 12000 : 26000,
    bloom: 0,
    pixelRatio: light ? 1.5 : 2,
    animate: !env.reducedMotion,
  }
}
