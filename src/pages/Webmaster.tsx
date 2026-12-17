import { Accordion } from '../components/ui/Accordion'
import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { H2, Section } from '../components/ui/Section'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { Calculator } from './webmaster/Calculator'
import { Examples } from './webmaster/Examples'
import { Info } from './webmaster/Info'
import { Services } from './webmaster/Services'

export default function Webmaster() {
  useSeo('webmaster')
  const w = fr.webmaster
  return (
    <>
      <section className="relative overflow-x-clip px-5 pb-12 pt-36 sm:px-8 md:pt-44">
        <div className="pointer-events-none absolute right-[-10%] top-10 h-[420px] w-[520px] rounded-full bg-cyan/10 blur-[100px]" />
        <div className="relative mx-auto max-w-[1200px]">
          <h1 className="max-w-3xl font-display text-[clamp(1.8rem,4.6vw,3.2rem)] leading-[1.15]">{w.intro.title}</h1>
          <p className="mt-6 max-w-xl text-[17px] text-muted">{w.intro.text}</p>
          <ButtonA href="#devis" external={false} className="mt-8">
            {w.intro.cta}
          </ButtonA>
        </div>
      </section>
      <Services />
      <Examples />
      <Calculator />
      <Info />
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <H2 id="faq-title" className="lg:sticky lg:top-28 lg:self-start">
            {w.faq.title}
          </H2>
          <Accordion items={[...w.faq.items]} />
        </div>
      </Section>
      <FinalCta title={w.finalCta.title} cta={w.finalCta.cta} message={w.finalCta.message} />
    </>
  )
}
