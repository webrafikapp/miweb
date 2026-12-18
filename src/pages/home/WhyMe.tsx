import { LineIcon, type LineIconName } from '../../components/icons/line'
import { H2, SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

const ICONS: LineIconName[] = ['tag', 'message', 'lifebuoy', 'key']

export function WhyMe() {
  const t = fr.home.why
  return (
    <SectionRow label={t.label} labelledBy="why-title" tone="soft">
      <H2 id="why-title">{t.title}</H2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((i, n) => (
          <li key={i.title} className={`${card} p-6`}>
            <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#eef1fe] text-blue">
              <LineIcon name={ICONS[n]} size={22} />
            </span>
            <h3 className="mt-5 font-display text-[19px] font-extrabold leading-snug">{i.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{i.text}</p>
          </li>
        ))}
      </ul>
    </SectionRow>
  )
}
