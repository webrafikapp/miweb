import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'

/** Counts from the previous value to the new one. The exact value is announced to screen readers. */
export function AnimatedNumber({
  value,
  format,
  className = '',
  testId,
}: {
  value: number
  format: (n: number) => string
  className?: string
  testId?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce || prev.current === value) {
      el.textContent = format(value)
      prev.current = value
      return
    }
    const controls = animate(prev.current, value, {
      duration: 0.45,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => (el.textContent = format(Math.round(v / 50) * 50)),
      onComplete: () => (el.textContent = format(value)),
    })
    prev.current = value
    return () => controls.stop()
  }, [value, format, reduce])

  return (
    <>
      <span ref={ref} aria-hidden="true" className={className}>
        {format(value)}
      </span>
      <span className="sr-only" aria-live="polite" data-testid={testId}>
        {format(value)}
      </span>
    </>
  )
}
