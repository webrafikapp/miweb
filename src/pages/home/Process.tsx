import { fr } from '../../content/fr'
import { Display, Kicker, NightSection, Reveal, graphite } from './night'

/** Text on the left, the three steps stacked on the right (text + split, as in DESIGN.md). */
export function Process() {
  const t = fr.home.process
  return (
    <NightSection labelledBy="process-title">
      <div className="grid gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
        <Reveal className="md:sticky md:top-32 md:self-start">
          <Kicker>{t.label}</Kicker>
          <Display id="process-title" className="mt-5 text-[clamp(2.25rem,4.6vw,4.05rem)]">
            {t.title}
          </Display>
        </Reveal>
        <ol aria-label={t.title} className="grid gap-3">
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className={`${graphite} grid gap-4 p-8 sm:grid-cols-[4.5rem_minmax(0,1fr)]`}>
                <span aria-hidden="true" className="font-wide text-[32px] leading-none text-slate">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-wide text-[24px] leading-[1.2]">{s.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-ash">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </NightSection>
  )
}
