import { useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * Shows a screenshot / window as a physical object floating over the page:
 * - rests at a slight 3D tilt (`rest`, in degrees),
 * - rises from a stronger tilt and straightens as it scrolls into view,
 * - follows the mouse a little on hover (springy), never with touch,
 * - casts a deep shadow under it and gets a faint glass sheen.
 * With reduced motion it stays still at its resting tilt.
 */
export function Tilt({
  children,
  rest = { x: 6, y: -8 },
  radius = 'rounded-lg',
  className = '',
}: {
  children: ReactNode
  rest?: { x: number; y: number }
  radius?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Scroll entrance: lies back (+22°), lower and smaller, until its top reaches 65% of the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 65%'] })
  const enterTilt = useTransform(scrollYProgress, [0, 1], [22, 0])
  const enterY = useTransform(scrollYProgress, [0, 1], [70, 0])
  const enterScale = useTransform(scrollYProgress, [0, 1], [0.9, 1])

  // Mouse: up to ±7° around the resting tilt.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 140, damping: 16 })
  const sy = useSpring(my, { stiffness: 140, damping: 16 })
  const rotateX = useTransform(() => rest.x + enterTilt.get() + sy.get())
  const rotateY = useTransform(() => rest.y + sx.get())
  // The sheen slides with the mouse.
  const sheenX = useTransform(sx, [-7, 7], ['-20%', '20%'])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    my.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`${/\babsolute\b/.test(className) ? '' : 'relative'} [perspective:1600px] ${className}`}>
      {/* Shadow on the "floor" behind the object. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] -bottom-[9%] top-[35%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.75),transparent)] blur-2xl"
      />
      <motion.div
        style={
          reduce
            ? { rotateX: rest.x, rotateY: rest.y }
            : { rotateX, rotateY, y: enterY, scale: enterScale }
        }
        className={`relative overflow-hidden ${radius} shadow-[0_50px_90px_-30px_rgba(0,0,0,.85),0_20px_40px_-20px_rgba(0,0,0,.7)] ring-1 ring-white/10 will-change-transform`}
      >
        {children}
        {/* Glass sheen. */}
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { x: sheenX }}
          className={`pointer-events-none absolute inset-0 ${radius} bg-[linear-gradient(115deg,rgba(255,255,255,.16)_0%,rgba(255,255,255,0)_38%)]`}
        />
      </motion.div>
    </div>
  )
}
