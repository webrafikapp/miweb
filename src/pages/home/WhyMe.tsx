import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function WhyMe() {
  const t = fr.home.why
  return (
    <SectionRow label={t.label}>
      <dl className="grid gap-x-12 sm:grid-cols-2">
        {t.items.map((i) => (
          <div key={i.title} className="border-t border-ink py-6">
            <dt className="font-display text-[20px] font-extrabold">{i.title}</dt>
            <dd className="mt-2 max-w-[26rem] text-[16px] leading-relaxed text-muted">{i.text}</dd>
          </div>
        ))}
      </dl>
    </SectionRow>
  )
}
