import { useId, type ReactNode } from 'react'

/** Desktop application window chrome (dark UI). */
export function AppWindow({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
  const id = useId()
  return (
    <figure aria-labelledby={id} className="min-w-0">
      <div className="overflow-hidden rounded-2xl border border-line bg-[#0b0f1c] shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
        <div className="flex h-9 items-center justify-between border-b border-white/5 bg-[#111729] px-3">
          <span className="text-[11px] text-[#8d9bc4]">{title}</span>
          <span className="flex gap-2.5 text-[#55607f]" aria-hidden="true">
            <span className="h-px w-2.5 translate-y-1 bg-current" />
            <span className="h-2.5 w-2.5 border border-current" />
            <span className="relative h-2.5 w-2.5">
              <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 rotate-45 bg-current" />
              <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 -rotate-45 bg-current" />
            </span>
          </span>
        </div>
        <div className="relative h-[330px] overflow-hidden text-[#dfe6ff]">{children}</div>
      </div>
      <figcaption id={id} className="mt-3 text-[14px] text-muted">
        {caption}
      </figcaption>
    </figure>
  )
}
