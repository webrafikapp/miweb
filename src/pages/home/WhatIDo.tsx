import { Link } from 'react-router'
import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

function Column({ title, text, items, to, cta }: { title: string; text: string; items: readonly string[]; to: string; cta: string }) {
  return (
    <div className="min-w-0">
      <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-tight">{title}</h2>
      <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-muted">{text}</p>
      <ul className="mt-7 border-t border-line">
        {items.map((i) => (
          <li key={i} className="border-b border-line py-3 text-[16px]">
            {i}
          </li>
        ))}
      </ul>
      <Link
        to={to}
        className="mt-4 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-[7px] hover:decoration-blue"
      >
        {cta}
      </Link>
    </div>
  )
}

export function WhatIDo() {
  const t = fr.home.whatIDo
  return (
    <SectionRow label={t.label}>
      <div className="grid gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
        <div className="md:pr-12">
          <Column {...t.web} to="/webmaster" />
        </div>
        <div className="md:pl-12">
          <Column {...t.apps} to="/applications" />
        </div>
      </div>
    </SectionRow>
  )
}
