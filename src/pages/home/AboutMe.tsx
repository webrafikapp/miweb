import { fr } from '../../content/fr'
import { waLink } from '../../lib/links'
import { WaDot } from '../../components/ui/Button'
import { Display, Kicker, NightSection, Reveal, graphite, pillGhost } from './night'

/** The team, last thing on the home page, just above the footer. */
export function AboutMe() {
  const t = fr.home.about
  return (
    <NightSection labelledBy="about-title">
      <div className={`${graphite} grid items-center gap-10 p-6 sm:p-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:gap-16 md:p-10`}>
        <Reveal>
          <figure className="mx-auto w-full max-w-[420px] md:mx-0">
            <img
              src="/images/rafik.webp"
              alt={t.alt}
              width={800}
              height={1078}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-lg object-cover object-[50%_18%]"
            />
            <figcaption className="mt-3 text-[14px] text-ash">{t.caption}</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.08}>
          <Kicker>{t.label}</Kicker>
          <Display id="about-title" className="mt-5 text-[clamp(2rem,3.6vw,3.05rem)]">
            {t.title}
          </Display>
          <p className="mt-6 max-w-[34rem] text-[16px] leading-relaxed text-ash">{t.p1}</p>
          <p className="mt-4 max-w-[34rem] text-[16px] leading-relaxed text-ash">{t.p2}</p>
          <a href={waLink(t.message)} target="_blank" rel="noopener noreferrer" className={`${pillGhost} mt-9`}>
            <WaDot />
            {t.cta}
          </a>
        </Reveal>
      </div>
    </NightSection>
  )
}
