import { BrowserFrame } from '../../components/mockups/BrowserFrame'
import { Tilt } from '../../components/ui/Tilt'
import { H2, SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import { AtlasBoutique } from './mockups/AtlasBoutique'
import { DarNour } from './mockups/DarNour'
import { RiadTamsamane } from './mockups/RiadTamsamane'

const sites = [
  { url: 'dar-nour.ma', label: 'Restaurant', el: <DarNour /> },
  { url: 'atlas-boutique.ma', label: 'Boutique en ligne', el: <AtlasBoutique /> },
  { url: 'riad-tamsamane.ma', label: 'Riad avec réservation', el: <RiadTamsamane /> },
]

/** Left, centre and right windows lean inwards like a fan. */
const FAN = [
  { x: 6, y: 14 },
  { x: 8, y: 0 },
  { x: 6, y: -14 },
]

export function Examples() {
  const t = fr.webmaster.examples
  return (
    <SectionRow label={t.label} labelledBy="examples-title">
      <H2 id="examples-title">{t.title}</H2>
      <p className="mt-4 text-[16px] text-muted">{t.text}</p>
      <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8">
        {sites.map((s, i) => (
          <div key={s.url} className={`min-w-0 ${i === 1 ? 'md:-translate-y-6' : ''}`}>
            <Tilt rest={FAN[i]}>
              <BrowserFrame url={s.url} label={`Exemple : ${s.label}`}>
                {s.el}
              </BrowserFrame>
            </Tilt>
            <p className="mt-6 text-[15px]">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[14px] text-muted">{t.disclaimer}</p>
    </SectionRow>
  )
}
