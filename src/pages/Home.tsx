import { useSeo } from '../lib/useSeo'
import { AboutMe } from './home/AboutMe'
import { Hero } from './home/Hero'
import { HomeCta } from './home/HomeCta'
import { Motto } from './home/Motto'
import { Process } from './home/Process'
import { WhatIDo } from './home/WhatIDo'
import { WhyMe } from './home/WhyMe'

/** Dark home page: the Earth hero, then the onyx system from .claude/skills/DESIGN.md. */
export default function Home() {
  useSeo('home')
  return (
    <div className="bg-onyx">
      <Hero />
      <WhatIDo />
      <Motto />
      <WhyMe />
      <Process />
      <HomeCta />
      {/* The team comes last, just above the footer. */}
      <AboutMe />
    </div>
  )
}
