import { FinalCta } from '../components/ui/FinalCta'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { WorkTeaser } from '../components/WorkTeaser'
import { AboutMe } from './home/AboutMe'
import { Hero } from './home/Hero'
import { Process } from './home/Process'
import { WhatIDo } from './home/WhatIDo'
import { WhyMe } from './home/WhyMe'

function Motto() {
  return (
    <section className="px-5 sm:px-9">
      <blockquote className="mx-auto max-w-[1240px] border-t border-line py-20 md:py-28">
        <p className="max-w-[20ch] font-display text-[clamp(2rem,5.4vw,4.4rem)] font-extrabold leading-[1.02] text-ink">
          <span className="text-blue">«&nbsp;</span>
          {fr.home.motto}
          <span className="text-blue">&nbsp;»</span>
        </p>
        <p className="mt-6 text-[15px] text-muted">Rafik, GoWebs</p>
      </blockquote>
    </section>
  )
}

export default function Home() {
  useSeo('home')
  const c = fr.home.finalCta
  return (
    <>
      <Hero />
      <WhatIDo />
      <AboutMe />
      <WorkTeaser />
      <Motto />
      <WhyMe />
      <Process />
      <FinalCta title={c.title} text={c.text} cta={c.cta} message={c.message} />
    </>
  )
}
