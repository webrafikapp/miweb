import { FinalCta } from '../components/ui/FinalCta'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { AboutMe } from './home/AboutMe'
import { Hero } from './home/Hero'
import { Process } from './home/Process'
import { WhatIDo } from './home/WhatIDo'
import { WhyMe } from './home/WhyMe'

export default function Home() {
  useSeo('home')
  const c = fr.home.finalCta
  return (
    <>
      <Hero />
      <WhatIDo />
      <AboutMe />
      <WhyMe />
      <Process />
      <FinalCta title={c.title} text={c.text} cta={c.cta} message={c.message} />
    </>
  )
}
