import type { ReactNode } from 'react'

/** Browser window chrome. On hover / focus the page inside scrolls down slowly. */
export function BrowserFrame({
  url,
  label,
  children,
  className = '',
  still = false,
}: {
  still?: boolean
  url: string
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <figure
      tabIndex={0}
      aria-label={label}
      className={`group relative overflow-hidden rounded-lg border border-[#d4d5da] bg-[#eef0f3] shadow-[0_18px_40px_-24px_rgba(11,11,12,.35)] outline-none focus-visible:ring-2 focus-visible:ring-blue ${className}`}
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
        <div className={still ? '' : "transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-380px)] group-focus:-translate-y-[calc(100%-380px)] motion-reduce:transition-none"}>
          {children}
        </div>
      </div>
    </figure>
  )
}
