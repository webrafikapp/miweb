import { useRef, useState, type ReactNode } from 'react'
import { useInView } from 'motion/react'

/** Browser window chrome. On hover / focus the page inside scrolls down slowly; on touch screens it plays by itself while on screen. */
export function BrowserFrame({
  url,
  label,
  children,
  className = '',
}: {
  url: string
  label: string
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [touch] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(hover: none)').matches)
  const inView = useInView(ref, { amount: 0.6 })
  const play = touch && inView
  return (
    <figure
      ref={ref}
      tabIndex={0}
      aria-label={label}
      className={`group relative overflow-hidden rounded-lg bg-[#eef0f3] outline-none focus-visible:ring-2 focus-visible:ring-ivory ${className}`}
    >
      <div className="flex h-9 items-center gap-1.5 bg-[#e3e6ed] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex h-5 flex-1 items-center rounded-md bg-white px-2.5 text-[11px] text-[#5b6475]">
          {url}
        </span>
      </div>
      <div className="relative h-[340px] overflow-hidden bg-white sm:h-[380px]">
        <div
          data-play={play}
          className="transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-380px)] group-focus:-translate-y-[calc(100%-380px)] data-[play=true]:-translate-y-[calc(100%-380px)] motion-reduce:transition-none"
        >
          {children}
        </div>
      </div>
    </figure>
  )
}
