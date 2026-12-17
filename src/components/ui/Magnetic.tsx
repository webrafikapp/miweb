import { useRef, type ReactNode } from 'react'

/** Child follows the pointer slightly. Off for touch and reduced motion. */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <span
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${
          (e.clientY - r.top - r.height / 2) * 0.35
        }px)`
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = ''
      }}
    >
      {children}
    </span>
  )
}
