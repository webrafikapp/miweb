export type ShapeName = 'galaxy' | 'browser' | 'phone' | 'dashboard' | 'logo'

/**
 * Turns the opaque pixels of an RGBA buffer into `count` 3D points,
 * centred on the image and scaled to world units.
 */
export function pointsFromMask(
  rgba: Uint8ClampedArray,
  w: number,
  h: number,
  count: number,
  scale: number,
  depth: number,
  step = 2,
  rnd: () => number = Math.random,
): Float32Array {
  const pts: number[] = []
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step) if (rgba[(y * w + x) * 4 + 3] > 120) pts.push(x, y)
  const out = new Float32Array(count * 3)
  const n = pts.length / 2
  if (!n) return out
  for (let i = 0; i < count; i++) {
    const j = Math.floor(rnd() * n) * 2
    out[i * 3] = (pts[j] - w / 2 + rnd() * step) * scale
    out[i * 3 + 1] = (h / 2 - (pts[j + 1] + rnd() * step)) * scale
    out[i * 3 + 2] = depth ? (rnd() - 0.5) * depth : 0
  }
  return out
}

type Draw = (x: CanvasRenderingContext2D) => void

function sample(count: number, w: number, h: number, draw: Draw, scale: number, depth = 0.3): Float32Array {
  let ctx: CanvasRenderingContext2D | null = null
  try {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    ctx = c.getContext('2d', { willReadFrequently: true })
  } catch {
    ctx = null
  }
  if (!ctx) return new Float32Array(count * 3)
  ctx.fillStyle = '#fff'
  ctx.strokeStyle = '#fff'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  draw(ctx)
  return pointsFromMask(ctx.getImageData(0, 0, w, h).data, w, h, count, scale, depth)
}

const rr = (x: CanvasRenderingContext2D, a: number, b: number, w: number, h: number, r: number) => {
  x.beginPath()
  x.roundRect(a, b, w, h, r)
}

function galaxy(count: number): Float32Array {
  const o = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const arm = i % 4
    const r = Math.pow(Math.random(), 0.7) * 3.6 + 0.1
    const a = r * 1.35 + (arm * Math.PI) / 2 + (Math.random() - 0.5) * (0.9 / r + 0.25)
    const th = (Math.random() - 0.5) * 0.35 * Math.exp(-r * 0.3)
    o[i * 3] = Math.cos(a) * r
    o[i * 3 + 1] = th
    o[i * 3 + 2] = Math.sin(a) * r
  }
  return o
}

const BUILDERS: Record<ShapeName, (count: number) => Float32Array> = {
    galaxy: (count) => galaxy(count),
    browser: (count) => sample(
      count,
      640,
      420,
      (x) => {
        x.lineWidth = 6
        rr(x, 10, 10, 620, 400, 22)
        x.stroke()
        x.beginPath()
        x.moveTo(10, 62)
        x.lineTo(630, 62)
        x.stroke()
        for (const c of [40, 66, 92]) {
          x.beginPath()
          x.arc(c, 36, 8, 0, 7)
          x.fill()
        }
        x.lineWidth = 3
        rr(x, 130, 24, 380, 24, 12)
        x.stroke()
        x.lineWidth = 4
        rr(x, 40, 90, 560, 140, 14)
        x.stroke()
        x.font = '800 46px Inter, Arial, sans-serif'
        x.fillText('Votre site', 70, 178)
        x.fillRect(40, 256, 300, 14)
        x.fillRect(40, 282, 210, 10)
        for (const c of [40, 235, 430]) {
          rr(x, c, 312, 170, 72, 12)
          x.lineWidth = 4
          x.stroke()
          x.fillRect(c + 16, 360, 90, 8)
        }
      },
      0.0095,
    ),
    phone: (count) => sample(
      count,
      300,
      560,
      (x) => {
        x.lineWidth = 7
        rr(x, 10, 10, 280, 540, 44)
        x.stroke()
        rr(x, 110, 26, 80, 16, 8)
        x.fill()
        x.lineWidth = 4
        rr(x, 36, 70, 228, 120, 16)
        x.stroke()
        x.font = '800 34px Inter, Arial, sans-serif'
        x.fillText('Mon app', 58, 142)
        rr(x, 36, 206, 108, 90, 14)
        x.stroke()
        rr(x, 156, 206, 108, 90, 14)
        x.stroke()
        ;[318, 352, 386, 420].forEach((y, i) => {
          x.beginPath()
          x.arc(52, y + 6, 8, 0, 7)
          x.fill()
          x.fillRect(72, y, i % 2 ? 140 : 180, 12)
        })
        rr(x, 80, 480, 140, 40, 20)
        x.fill()
      },
      0.0092,
    ),
    dashboard: (count) => sample(
      count,
      640,
      420,
      (x) => {
        x.lineWidth = 6
        rr(x, 10, 10, 620, 400, 20)
        x.stroke()
        x.beginPath()
        x.moveTo(130, 10)
        x.lineTo(130, 410)
        x.stroke()
        for (const y of [50, 90, 130, 170, 210]) x.fillRect(32, y, 74, 10)
        for (const c of [160, 320, 480]) {
          rr(x, c - 5, 34, 140, 64, 10)
          x.lineWidth = 4
          x.stroke()
          x.fillRect(c + 10, 72, 70, 14)
        }
        ;[0.45, 0.7, 0.55, 0.9, 0.65, 0.8].forEach((v, i) => x.fillRect(160 + i * 46, 380 - v * 240, 28, v * 240))
        x.lineWidth = 26
        x.beginPath()
        x.arc(530, 265, 70, -1.57, 2.9)
        x.stroke()
        x.lineWidth = 8
        x.beginPath()
        x.arc(530, 265, 70, 2.9, 4.71)
        x.stroke()
      },
      0.0095,
    ),
    logo: (count) => sample(
      count,
      900,
      220,
      (x) => {
        x.font = '800 168px Inter, Arial, sans-serif'
        x.textAlign = 'center'
        x.textBaseline = 'middle'
        x.fillText('GoWebs', 450, 118)
      },
      0.0085,
      0.5,
    ),
}

export function buildShapes(count: number): Record<ShapeName, Float32Array> {
  const out = {} as Record<ShapeName, Float32Array>
  for (const name of Object.keys(BUILDERS) as ShapeName[]) out[name] = BUILDERS[name](count)
  return out
}

const nextTask = () => new Promise<void>((r) => setTimeout(r, 0))

/** Same as buildShapes, but gives the main thread back between shapes (no long blocking task). */
export async function buildShapesAsync(
  count: number,
  yieldFn: () => Promise<void> = nextTask,
): Promise<Record<ShapeName, Float32Array>> {
  const out = {} as Record<ShapeName, Float32Array>
  for (const name of Object.keys(BUILDERS) as ShapeName[]) {
    await yieldFn()
    out[name] = BUILDERS[name](count)
  }
  return out
}
