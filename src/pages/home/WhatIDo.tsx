import { Link } from 'react-router'
import { fr } from '../../content/fr'
import { Tilt } from '../../components/ui/Tilt'
import { Display, Kicker, NightSection, Reveal, graphite, pillGhost } from './night'

type Panel = {
  title: string
  text: string
  items: readonly string[]
  cta: string
  price: string
}

/** One service: a flat graphite card with two real screenshots, then the text. */
function ServicePanel({ t, to, shots }: { t: Panel; to: string; shots: [string, string] }) {
  return (
    <div className={`${graphite} flex h-full min-w-0 flex-col p-5 sm:p-8`}>
      {/* Two real screenshots floating at opposite 3D tilts, the front one overlapping. */}
      <div aria-hidden="true" className="relative aspect-[16/11]">
        <Tilt rest={{ x: 8, y: -16 }} className="absolute right-[2%] top-[4%] w-[62%] opacity-80">
          <img src={shots[1]} alt="" loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
        </Tilt>
        <Tilt rest={{ x: 8, y: 14 }} className="absolute bottom-[4%] left-[2%] w-[68%]">
          <img src={shots[0]} alt="" loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
        </Tilt>
      </div>
      <Display as="h3" className="mt-8 text-[clamp(1.75rem,2.6vw,2rem)]">
        {t.title}
      </Display>
      <p className="mt-3 max-w-[30rem] text-[16px] leading-relaxed text-ash">{t.text}</p>
      <p className="mt-3 text-[14px] text-slate">{t.items.join('  ·  ')}</p>
      {/* Phones: price on top, button below on one line. Wider screens: side by side. */}
      <div className="mt-auto flex flex-col items-start gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[16px] text-ivory">{t.price}</span>
        <Link to={to} className={`${pillGhost} whitespace-nowrap max-sm:gap-2 max-sm:px-4 max-sm:text-[clamp(13px,3.9vw,15px)]`}>
          {t.cta}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}

export function WhatIDo() {
  const t = fr.home.whatIDo
  return (
    <NightSection labelledBy="what-title">
      <Reveal>
        <Kicker>{t.label}</Kicker>
        <Display id="what-title" className="mt-5 max-w-[18ch] text-[clamp(2.25rem,4.6vw,4.05rem)]">
          {t.title} {t.accent}
        </Display>
      </Reveal>
      <div className="mt-14 grid gap-3 md:mt-16 md:grid-cols-2">
        <Reveal className="h-full min-w-0">
          <ServicePanel t={t.web} to="/webmaster" shots={['/images/work/rocstones.webp', '/images/work/bnt.webp']} />
        </Reveal>
        <Reveal delay={0.1} className="h-full min-w-0">
          <ServicePanel t={t.apps} to="/applications" shots={['/images/rgym/tableau-de-bord.webp', '/images/yokka/commande.webp']} />
        </Reveal>
      </div>
    </NightSection>
  )
}
