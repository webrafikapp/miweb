import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { PageHeader, SectionRow } from '../components/ui/Section'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { AppDevis } from './applications/AppDevis'
import { AppExamples } from './applications/Examples'
import { RGym } from './applications/RGym'
import { Yokka } from './applications/Yokka'

export default function Applications() {
  useSeo('applications')
  const a = fr.applications
  return (
    <>
      <PageHeader title={a.intro.title} lead={a.intro.text}>
        <ButtonA href="#devis-app" external={false}>
          {a.intro.cta}
        </ButtonA>
      </PageHeader>
      <SectionRow label={a.types.title}>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {a.types.items.map((i) => (
            <div key={i.title} className="border-b border-line py-5 sm:[&:nth-child(-n+2)]:border-t first:border-t">
              <dt className="font-display text-[19px] font-extrabold">{i.title}</dt>
              <dd className="mt-1 text-[15px] text-muted">{i.text}</dd>
            </div>
          ))}
        </dl>
      </SectionRow>
      <AppExamples />
      <Yokka />
      <RGym />
      <AppDevis />
      <FinalCta title={a.finalCta.title} cta={a.finalCta.cta} message={a.finalCta.message} />
    </>
  )
}
