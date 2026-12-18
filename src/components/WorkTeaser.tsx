import { Link } from 'react-router'
import { H2, SectionRow } from './ui/Section'
import { fr } from '../content/fr'

/** Short version of the real projects for the home page; the full one (with captures) is on /webmaster. */
export function WorkTeaser() {
  const t = fr.work
  return (
    <SectionRow label={t.label} labelledBy="work-teaser-title">
      <H2 id="work-teaser-title">{t.title}</H2>
      <ul className="mt-8 border-t border-line md:grid md:grid-cols-3 md:gap-8 md:border-t-0">
        {t.items.map((s) => (
          <li key={s.url} className="border-b border-line py-3 md:border-b-0 md:border-t md:border-ink md:pt-5">
            {'href' in s ? (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.name} (nouvel onglet)`}
                className="inline-flex min-h-11 items-center font-display text-[22px] font-extrabold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-blue"
              >
                {s.name}
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center font-display text-[22px] font-extrabold text-ink">{s.name}</span>
            )}
            <p className="mt-1 text-[15px] text-muted">
              {s.kind}
              {'status' in s && <span className="text-blue">{`, ${s.status.toLowerCase()}`}</span>}
            </p>
          </li>
        ))}
      </ul>
      <Link
        to="/webmaster#realisations"
        className="mt-6 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-[7px] hover:decoration-blue"
      >
        {t.more}
      </Link>
    </SectionRow>
  )
}
