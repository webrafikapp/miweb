import { useEffect, useRef, useState } from 'react'
import type { ShapeName } from './shapes'
import { getQuality } from './quality'

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

const glow =
  'radial-gradient(ellipse 60% 55% at 70% 50%, rgba(139,92,246,.28), transparent 70%), radial-gradient(ellipse 40% 40% at 78% 45%, rgba(34,211,238,.16), transparent 70%), #04060f'

export default function GalaxyCanvas({
  className = '',
  onShape,
}: {
  className?: string
  onShape?: (name: ShapeName) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [supported] = useState(supportsWebGL)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const onShapeRef = useRef(onShape)
  onShapeRef.current = onShape

  useEffect(() => {
    if (!supported || !canvasRef.current) return
    const canvas = canvasRef.current
    let disposed = false
    let handle: { dispose(): void; setPaused(p: boolean): void } | null = null
    let io: IntersectionObserver | null = null
    let visible = true
    const onVis = () => handle?.setPaused(document.hidden || !visible)

    ;(async () => {
      try {
        // Start after the page is loaded and the browser is idle, so the text shows first.
        if (document.readyState !== 'complete') await new Promise((r) => window.addEventListener('load', r, { once: true }))
        await new Promise((r) => ('requestIdleCallback' in window ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 300)))
        await document.fonts?.ready
        const [{ createGalaxy }, { buildShapesAsync }] = await Promise.all([import('./engine'), import('./shapes')])
        if (disposed) return
        const quality = getQuality({
          width: window.innerWidth,
          cores: navigator.hardwareConcurrency || 4,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        })
        const shapes = await buildShapesAsync(quality.count)
        if (disposed) return
        handle = createGalaxy(canvas, {
          quality,
          shapes,
          interactionTarget: canvas.closest<HTMLElement>('section') ?? canvas.parentElement ?? canvas,
          onShape: (n) => onShapeRef.current?.(n),
        })
        setReady(true)
        io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting
          onVis()
        })
        io.observe(canvas)
        document.addEventListener('visibilitychange', onVis)
      } catch (err) {
        console.warn('Galaxy disabled:', err)
        if (!disposed) setFailed(true)
      }
    })()

    return () => {
      disposed = true
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      handle?.dispose()
    }
  }, [supported])

  if (!supported || failed) {
    return <div data-testid="galaxy-fallback" aria-hidden="true" className={className} style={{ background: glow }} />
  }
  return (
    <div aria-hidden="true" className={className} style={{ background: glow }}>
      <canvas
        ref={canvasRef}
        className="block h-full w-full transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  )
}
