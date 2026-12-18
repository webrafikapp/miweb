import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { LineIcon } from '../components/icons/line'
import { MiniArt } from '../components/illustrations/MiniArt'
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
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {a.types.items.map((i) => (
            <li
              key={i.title}
              className={`${card} p-3.5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#cfd6fb] hover:shadow-[0_18px_40px_-24px_rgba(35,64,232,.35)]`}
            >
              <MiniArt name={i.art} />
              <div className="px-1.5 pb-1.5 pt-4">
                <h3 className="flex items-center gap-2 font-display text-[18px] font-extrabold">
                  <LineIcon name={i.icon} size={18} strokeWidth={2} className="text-blue" />
                  {i.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{i.text}</p>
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
