import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/*
 * Home sections follow the dark system in .claude/skills/DESIGN.md:
 * one onyx canvas, flat graphite cards (12px, no shadow), ivory text, ash for secondary text,
 * wide medium-weight display type, pill controls. Orange is kept for the primary action only.
 */

export function NightSection({
  id,
  labelledBy,
  className = '',
  children,
}: {
  id?: string
  labelledBy?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative scroll-mt-20 bg-onyx px-5 text-ivory sm:px-9 ${className}`}>
      <div className="mx-auto max-w-[1200px] py-24 md:py-32">{children}</div>
    </section>
  )
}

/** Small uppercase label above a title, in ash. */
export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ash">{children}</p>
}

/** Wide, medium-weight display title. */
export function Display({
  id,
  as: Tag = 'h2',
  className = '',
  children,
}: {
  id?: string
  as?: 'h2' | 'h3' | 'p'
  className?: string
  children: ReactNode
}) {
  return (
    <Tag id={id} className={`font-wide leading-[1.1] text-ivory ${className}`}>
      {children}
    </Tag>
  )
}

/** Flat card one step lighter than the canvas. */
export const graphite = 'rounded-xl bg-graphite'

/** Pill buttons: orange for the one primary action, ivory outline for the rest. */
export const pillPrimary =
  'inline-flex min-h-12 items-center gap-2.5 rounded-full bg-orange px-6 text-[16px] font-normal text-white transition-colors hover:bg-orange-light'
export const pillGhost =
  'inline-flex min-h-12 items-center gap-2.5 rounded-full border border-ivory px-6 text-[16px] font-normal text-ivory transition-colors hover:bg-obsidian'

/** Fades up gently when it enters the screen (once). */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
