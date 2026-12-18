import { Accordion } from '../components/ui/Accordion'
import { ButtonA } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { PageHeader, SectionRow } from '../components/ui/Section'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'
import { Calculator } from './webmaster/Calculator'
import { RealWork } from '../components/RealWork'
import { Examples } from './webmaster/Examples'
import { Info } from './webmaster/Info'
import { Services } from './webmaster/Services'

export default function Webmaster() {
  useSeo('webmaster')
  const w = fr.webmaster
  return (
    <>
      <PageHeader title={w.intro.title} lead={w.intro.text}>
        <ButtonA href="#devis" external={false}>
          {w.intro.cta}
        </ButtonA>
      </PageHeader>
      <Services />
      <RealWork />
      <Examples />
      <Calculator />
      <Info />
      <SectionRow label={w.faq.title} labelledBy="faq-title">
        <h2 id="faq-title" className="sr-only">
          {w.faq.title}
        </h2>
        <Accordion items={[...w.faq.items]} />
      </SectionRow>
      <FinalCta title={w.finalCta.title} cta={w.finalCta.cta} message={w.finalCta.message} />
    </>
  )
}
