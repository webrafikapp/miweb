import type { ReactNode } from 'react'
import { SplitTitle } from './SplitTitle'

/** Section: small uppercase label in ash, then the content. One onyx canvas everywhere (DESIGN.md); `tone` is kept for compatibility. */
export function SectionRow({
  label,
  id,
  labelledBy,
  className = '',
  children,
}: {
  label: string
  id?: string
  labelledBy?: string
  className?: string
  /** Ignored since the dark redesign (one canvas everywhere); kept so callers don't break. */
  tone?: 'white' | 'soft'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-20 px-5 sm:px-9 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] py-20 md:py-28">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ash">{label}</p>
        <div className="mt-5 min-w-0">{children}</div>
      </div>
    </section>
  )
}

/** Flat graphite card, one step lighter than the canvas: 12px radius, no border, no shadow. */
export const card = 'rounded-xl bg-graphite'

export function H2({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`font-wide text-[clamp(1.9rem,3.6vw,2.65rem)] leading-[1.15] text-ink ${className}`}>
      {children}
    </h2>
  )
}

/** Page header for inner pages: big title + lead, left aligned. */
export function PageHeader({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <header className="px-5 pb-14 pt-32 sm:px-9 md:pb-20 md:pt-40">
      <div className="mx-auto max-w-[1240px]">
        <SplitTitle
          text={title}
          className="max-w-[16ch] font-wide text-[clamp(2.2rem,5.6vw,4.2rem)] leading-[0.98] text-ink"
        />
        <div className="fade-late">
          <p className="mt-7 max-w-[34rem] text-[18px] leading-relaxed text-muted">{lead}</p>
          {children && <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">{children}</div>}
        </div>
      </div>
    </header>
  )
}

/** Plain section without a margin label (rule on top, same rhythm as SectionRow). */
export function Section({
  id,
  className = '',
  children,
  labelledBy,
}: {
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`px-5 sm:px-9 ${className}`}>
      <div className="mx-auto w-full max-w-[1240px] py-16 md:py-24">{children}</div>
    </section>
  )
}
