import { LineIcon } from '../../components/icons/line'
import { H2, SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Services() {
  const t = fr.webmaster.services
  return (
    <SectionRow label={t.title} labelledBy="services-title">
      <H2 id="services-title">{t.heading}</H2>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((i) => (
          <li key={i.title} className={`${card} p-8`}>
            <div>
              <LineIcon name={i.icon} size={22} strokeWidth={1.6} className="text-ash" />
              <h3 className="mt-8 font-wide text-[21px] leading-[1.2]">{i.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{i.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </SectionRow>
  )
}
