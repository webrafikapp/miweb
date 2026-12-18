import { LineIcon, type LineIconName } from '../../components/icons/line'
import { H2, SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

const ICONS: LineIconName[] = ['message', 'code', 'rocket']

export function Process() {
  const t = fr.home.process
  return (
    <SectionRow label={t.label} labelledBy="process-title">
      <H2 id="process-title">{t.title}</H2>
      <ol aria-label={t.title} className="mt-10 grid gap-4 md:grid-cols-3">
        {t.steps.map((s, i) => (
          <li key={s.title} className={`${card} relative p-6`}>
            <div className="flex items-center justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-blue font-display text-[24px] font-extrabold text-white shadow-[0_10px_24px_-10px_rgba(35,64,232,.7)]">
                {i + 1}
              </span>
              <LineIcon name={ICONS[i]} size={26} className="text-[#8f9cf3]" />
            </div>
            <h3 className="mt-5 font-display text-[19px] font-extrabold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </SectionRow>
  )
}
