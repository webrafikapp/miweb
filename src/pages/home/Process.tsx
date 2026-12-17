import { H2, SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Process() {
  const t = fr.home.process
  return (
    <SectionRow label={t.label} labelledBy="process-title">
      <H2 id="process-title">{t.title}</H2>
      <ol aria-label={t.title} className="mt-12 grid gap-10 md:grid-cols-3 md:gap-10">
        {t.steps.map((s, i) => (
          <li key={s.title}>
            <span className="font-display text-[56px] font-extrabold leading-none text-blue">{i + 1}</span>
            <h3 className="mt-4 text-[18px] font-semibold">{s.title}</h3>
            <p className="mt-2 max-w-xs text-[16px] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </SectionRow>
  )
}
