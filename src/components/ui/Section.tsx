import type { ReactNode } from 'react'
import { SplitTitle } from './SplitTitle'

/** Editorial row: thin rule on top, small label in the left margin, content on the right. */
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
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`px-5 sm:px-9 ${className}`}>
      <div className="mx-auto grid max-w-[1240px] gap-6 border-t border-line py-16 md:grid-cols-[200px_1fr] md:gap-10 md:py-24">
        <p className="pt-1 text-[14px] text-muted">{label}</p>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export function H2({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`font-display text-[clamp(1.6rem,3.2vw,2.35rem)] font-extrabold leading-[1.08] text-ink ${className}`}>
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
          className="max-w-[16ch] font-display text-[clamp(2.2rem,5.6vw,4.2rem)] font-extrabold leading-[0.98] text-ink"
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
      <div className="mx-auto w-full max-w-[1240px] border-t border-line py-16 md:py-24">{children}</div>
    </section>
  )
}
