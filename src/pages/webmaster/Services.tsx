import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Services() {
  const t = fr.webmaster.services
  return (
    <Section labelledBy="services-title" className="!pt-8">
      <H2 id="services-title">{t.title}</H2>
      <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((i) => (
          <div key={i.title} className="border-t border-line py-6">
            <dt className="font-semibold text-text">{i.title}</dt>
            <dd className="mt-2 text-[15px] text-muted">{i.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
