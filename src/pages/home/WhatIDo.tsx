import { Link } from 'react-router'
import { AppIcon, BrowserIcon, CheckIcon } from '../../components/icons'
import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function WhatIDo() {
  const t = fr.home.whatIDo
  return (
    <Section labelledBy="what-title">
      <H2 id="what-title" className="max-w-xl">
        {t.title}
      </H2>
      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        <article className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-7 sm:p-10 lg:col-span-7">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
          <BrowserIcon width={34} height={34} className="text-cyan" />
          <h3 className="mt-6 font-display text-xl">{t.web.title}</h3>
          <p className="mt-3 max-w-md text-muted">{t.web.text}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.web.items.map((i) => (
              <li key={i} className="flex gap-2.5 text-[15px]">
                <CheckIcon width={18} height={18} className="mt-1 shrink-0 text-cyan" />
                {i}
              </li>
            ))}
          </ul>
          <Link to="/webmaster" className="mt-9 inline-block font-semibold text-text underline decoration-cyan/60 underline-offset-[6px] hover:decoration-cyan">
            {t.web.cta}
          </Link>
        </article>

        <article className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-surface-2 to-surface p-7 sm:p-10 lg:col-span-5">
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet/15 blur-3xl" />
          <AppIcon width={34} height={34} className="text-violet" />
          <h3 className="mt-6 font-display text-xl">{t.apps.title}</h3>
          <p className="mt-3 text-muted">{t.apps.text}</p>
          <ul className="mt-7 space-y-3">
            {t.apps.items.map((i) => (
              <li key={i} className="flex gap-2.5 text-[15px]">
                <CheckIcon width={18} height={18} className="mt-1 shrink-0 text-violet" />
                {i}
              </li>
            ))}
          </ul>
          <Link to="/applications" className="mt-9 inline-block font-semibold text-text underline decoration-violet/60 underline-offset-[6px] hover:decoration-violet">
            {t.apps.cta}
          </Link>
        </article>
      </div>
    </Section>
  )
}
