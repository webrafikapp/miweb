import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { H2, Section } from '../components/ui/Section'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { AppDevis } from './applications/AppDevis'
import { AppExamples } from './applications/Examples'
import { RGym } from './applications/RGym'

export default function Applications() {
  useSeo('applications')
  const a = fr.applications
  return (
    <>
      <section className="relative overflow-x-clip px-5 pb-12 pt-36 sm:px-8 md:pt-44">
        <div className="pointer-events-none absolute right-[-10%] top-10 h-[420px] w-[520px] rounded-full bg-violet/15 blur-[100px]" />
        <div className="relative mx-auto max-w-[1200px]">
          <h1 className="max-w-3xl font-display text-[clamp(1.8rem,4.6vw,3.2rem)] leading-[1.15]">{a.intro.title}</h1>
          <p className="mt-6 max-w-xl text-[17px] text-muted">{a.intro.text}</p>
          <ButtonA href="#devis-app" external={false} className="mt-8">
            {a.intro.cta}
          </ButtonA>
        </div>
      </section>
      <AppExamples />
      <Section labelledBy="types-title">
        <H2 id="types-title">{a.types.title}</H2>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {a.types.items.map((i) => (
            <div key={i.title} className="border-t border-line py-6">
              <dt className="font-semibold text-text">{i.title}</dt>
              <dd className="mt-2 text-[15px] text-muted">{i.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <RGym />
      <AppDevis />
      <FinalCta title={a.finalCta.title} cta={a.finalCta.cta} message={a.finalCta.message} />
    </>
  )
}
