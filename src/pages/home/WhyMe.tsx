import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { fr } from '../../content/fr'
import { Display, Kicker, NightSection, Reveal, graphite } from './night'

const fmt = (n: number) => Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, '.')

/** Counts up from 0 the first time it scrolls into view. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduce) {
      el.textContent = fmt(value)
      return
    }
    const c = animate(0, value, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => (el.textContent = fmt(v)) })
    return () => c.stop()
  }, [inView, value, reduce])
  return (
    <span ref={ref} aria-hidden="true">
      {reduce ? fmt(value) : '0'}
    </span>
  )
}

export function WhyMe() {
  const t = fr.home.why
  return (
    <NightSection labelledBy="why-title">
      <Reveal>
        <Kicker>{t.label}</Kicker>
        <Display id="why-title" className="mt-5 text-[clamp(2.25rem,4.6vw,4.05rem)]">
          {t.title}
        </Display>
      </Reveal>
      <ul className="mt-14 grid gap-3 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {t.items.map((i, n) => (
          <li key={i.title} className="h-full">
            <Reveal delay={n * 0.08} className={`${graphite} flex h-full flex-col p-8`}>
              <p aria-hidden="true" className="h-5 text-[12px] uppercase tracking-[0.14em] text-ash">
                {i.prefix === '<' ? 'moins de' : i.prefix}
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 font-wide leading-none text-ivory">
                <span className="text-[clamp(2.6rem,3.5vw,3.25rem)]">
                  <CountUp value={i.value} />
                  <span className="sr-only">{`${i.prefix} ${fmt(i.value)} ${i.unit}`}</span>
                </span>
                <span className="text-[16px] text-ash">{i.unit}</span>
              </p>
              <h3 className="mt-10 text-[18px] text-ivory">{i.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ash">{i.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </NightSection>
  )
}
