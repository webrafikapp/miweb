import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/** True once the element has been on screen (immediately under reduced motion). */
export function useActive<T extends Element>() {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  return { ref, active: inView || !!reduce, reduce: !!reduce }
}

/** Number that counts up from 0 when `active`. */
export function Count({ to, active, suffix = '' }: { to: number; active: boolean; suffix?: string }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!active) return
    const c = animate(0, to, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [active, to])
  return (
    <>
      {v.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')}
      {suffix}
    </>
  )
}

/** Ticks every `ms` while `active` (and not reduced). */
export function useTicker(active: boolean, reduce: boolean, ms: number) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!active || reduce) return
    const id = setInterval(() => setTick((t) => t + 1), ms)
    return () => clearInterval(id)
  }, [active, reduce, ms])
  return tick
}

export function SideNav({ items, accent }: { items: string[]; accent: string }) {
  return (
    <div className="hidden w-[92px] shrink-0 flex-col gap-1 border-r border-white/5 bg-[#0d1324] p-2 2xl:flex">
      {items.map((i, k) => (
        <span
          key={i}
          className="truncate rounded-md px-2 py-1.5 text-[10px]"
          style={k === 0 ? { background: accent + '22', color: accent } : { color: '#7d89ad' }}
        >
          {i}
        </span>
      ))}
    </div>
  )
}
