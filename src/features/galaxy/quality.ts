export interface Quality {
  count: number
  bloom: number
  pixelRatio: number
  animate: boolean
}

export function getQuality(env: { width: number; cores: number; reducedMotion: boolean }): Quality {
  const light = env.width < 768 || env.cores <= 4
  return {
    count: light ? 15000 : 40000,
    bloom: light ? 0.45 : 0.85,
    pixelRatio: light ? 1.5 : 2,
    animate: !env.reducedMotion,
  }
}
