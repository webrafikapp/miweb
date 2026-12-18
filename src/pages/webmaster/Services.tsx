import { LineIcon } from '../../components/icons/line'
import { MiniArt } from '../../components/illustrations/MiniArt'
import { H2, SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Services() {
  const t = fr.webmaster.services
  return (
    <SectionRow label={t.title} labelledBy="services-title">
      <H2 id="services-title">{t.heading}</H2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((i) => (
          <li key={i.title} className={`${card} group p-3.5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#cfd6fb] hover:shadow-[0_18px_40px_-24px_rgba(35,64,232,.35)]`}>
            <MiniArt name={i.art} />
            <div className="px-1.5 pb-1.5 pt-4">
              <h3 className="flex items-center gap-2 font-display text-[18px] font-extrabold">
                <LineIcon name={i.icon} size={18} strokeWidth={2} className="text-blue" />
                {i.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{i.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </SectionRow>
  )
}
