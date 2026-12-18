import { Accordion } from '../components/ui/Accordion'
import { ButtonA, WhatsAppButton } from '../components/ui/Button'
import { FinalCta } from '../components/ui/FinalCta'
import { H2, PageHeader, SectionRow } from '../components/ui/Section'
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
      <SectionRow label="FAQ" labelledBy="faq-title" tone="soft">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
          <div>
            <H2 id="faq-title">{w.faq.title}</H2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-muted">{w.faq.more}</p>
            <WhatsAppButton className="mt-6" label={w.faq.cta} message={w.faq.message} />
          </div>
          <Accordion items={[...w.faq.items]} />
        </div>
      </SectionRow>
      <FinalCta title={w.finalCta.title} cta={w.finalCta.cta} message={w.finalCta.message} />
    </>
  )
}
