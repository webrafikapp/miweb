import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { LineIcon } from '../components/icons/line'
import { H2, PageHeader, SectionRow, card } from '../components/ui/Section'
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
      <SectionRow label={a.types.title} labelledBy="types-title">
        <H2 id="types-title">{a.types.heading}</H2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {a.types.items.map((i) => (
            <li
              key={i.title}
              className={`${card} p-8`}
            >
              <div>
                <LineIcon name={i.icon} size={22} strokeWidth={1.6} className="text-ash" />
                <h3 className="mt-8 font-wide text-[21px] leading-[1.2]">{i.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{i.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </SectionRow>
      <AppExamples />
      <Yokka />
      <RGym />
      <AppDevis />
      <FinalCta title={a.finalCta.title} cta={a.finalCta.cta} message={a.finalCta.message} />
    </>
  )
}
