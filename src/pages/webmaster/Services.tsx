import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Services() {
  const t = fr.webmaster.services
  return (
    <SectionRow label={t.title}>
      <dl className="grid gap-x-12 lg:grid-cols-2">
        {t.items.map((i) => (
          <div key={i.title} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-4 border-b border-line py-5 first:border-t lg:[&:nth-child(2)]:border-t">
            <dt className="font-display text-[18px] font-extrabold">{i.title}</dt>
            <dd className="text-[15px] leading-relaxed text-muted">{i.text}</dd>
          </div>
        ))}
      </dl>
    </SectionRow>
  )
}
