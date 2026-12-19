import { AppWindow } from '../../components/mockups/AppWindow'
import { H2, SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import { PharmacieWindow } from './mockups/PharmacieWindow'
import { PointDeVenteWindow } from './mockups/PointDeVenteWindow'
import { RGymWindow } from './mockups/RGymWindow'

export function AppExamples() {
  const t = fr.applications.examples
  const windows = [
    { title: 'R-GYM — Tableau de bord', caption: t.rgym, el: <RGymWindow /> },
    { title: 'Pharmacie — Tableau de bord', caption: t.pharmacie, el: <PharmacieWindow /> },
    { title: 'Caisse — Vente', caption: t.pos, el: <PointDeVenteWindow /> },
  ]
  return (
    <SectionRow label={t.label} labelledBy="app-examples-title">
      <H2 id="app-examples-title">{t.title}</H2>
      <div
        tabIndex={0}
        aria-label={t.title}
        role="region"
        className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-6 pb-16 [scrollbar-width:thin] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
      >
        {windows.map((w, i) => (
          <div key={w.caption} className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
            <AppWindow title={w.title} caption={w.caption} rest={[{ x: 6, y: 14 }, { x: 8, y: 0 }, { x: 6, y: -14 }][i]}>
              {w.el}
            </AppWindow>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-muted">{t.disclaimer}</p>
    </SectionRow>
  )
}
