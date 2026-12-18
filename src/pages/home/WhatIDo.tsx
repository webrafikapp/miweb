import { Link } from 'react-router'
import { LineIcon } from '../../components/icons/line'
import { MiniArt, type ArtName } from '../../components/illustrations/MiniArt'
import { SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

function Column({
  title,
  text,
  items,
  to,
  cta,
  arts,
}: {
  title: string
  text: string
  items: readonly string[]
  to: string
  cta: string
  arts: [ArtName, ArtName]
}) {
  return (
    <div className={`${card} flex min-w-0 flex-col p-4 sm:p-5`}>
      <div className="grid grid-cols-2 gap-3">
        <MiniArt name={arts[0]} />
        <MiniArt name={arts[1]} />
      </div>
      <div className="flex flex-1 flex-col px-1 pt-6 sm:px-2">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold leading-tight">{title}</h2>
        <p className="mt-3 max-w-[30rem] text-[16px] leading-relaxed text-muted">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {items.map((i) => (
            <li key={i} className="inline-flex items-center gap-1.5 rounded-full bg-[#eef1fe] px-3 py-1.5 text-[14px] font-medium text-[#1a31b8]">
              <LineIcon name="check" size={13} strokeWidth={2.6} />
              {i}
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-6 font-semibold text-blue hover:text-blue-dark"
        >
          {cta}
          <span aria-hidden="true">›</span>
        </Link>
      </div>
    </div>
  )
}

export function WhatIDo() {
  const t = fr.home.whatIDo
  return (
    <SectionRow label={t.label} tone="soft">
      <div className="mt-2 grid gap-5 md:grid-cols-2">
        <Column {...t.web} to="/webmaster" arts={['vitrine', 'ecommerce']} />
        <Column {...t.apps} to="/applications" arts={['pharmacie', 'gym']} />
      </div>
    </SectionRow>
  )
}
