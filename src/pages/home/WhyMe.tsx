import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function WhyMe() {
  const t = fr.home.why
  return (
    <Section labelledBy="why-title">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <H2 id="why-title" className="lg:sticky lg:top-28 lg:self-start">
          {t.title}
        </H2>
        <dl className="divide-y divide-line border-y border-line">
          {t.items.map((i) => (
            <div key={i.title} className="grid gap-2 py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <dt className="font-semibold text-text">{i.title}</dt>
              <dd className="text-muted">{i.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
