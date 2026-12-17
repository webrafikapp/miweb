import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Process() {
  const t = fr.home.process
  return (
    <Section labelledBy="process-title">
      <H2 id="process-title">{t.title}</H2>
      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-10 bottom-10 w-px bg-gradient-to-b from-cyan/60 via-violet/50 to-transparent md:left-5 md:right-5 md:top-[19px] md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r"
        />
        <ol aria-label={t.title} className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {t.steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 md:block">
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet/50 bg-night font-display text-sm text-text">
              {i + 1}
            </span>
            <div className="md:mt-6">
              <h3 className="font-semibold text-text">{s.title}</h3>
              <p className="mt-2 max-w-xs text-muted">{s.text}</p>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  )
}
