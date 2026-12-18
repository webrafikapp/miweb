import { Link } from 'react-router'
import { H2, SectionRow, card } from './ui/Section'
import { fr } from '../content/fr'

/** Short version of the real projects for the home page; the full one (with scrolling captures) is on /webmaster. */
export function WorkTeaser() {
  const t = fr.work
  return (
    <SectionRow label={t.label} labelledBy="work-teaser-title">
      <H2 id="work-teaser-title">{t.title}</H2>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {t.items.map((s) => (
          <li key={s.url} className={`${card} overflow-hidden`}>
            <div className="aspect-[16/10] overflow-hidden border-b border-line bg-soft">
              <img src={s.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="p-5">
              {'href' in s ? (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (nouvel onglet)`}
                  className="inline-flex min-h-11 items-center font-display text-[21px] font-extrabold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-blue"
                >
                  {s.name}
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center font-display text-[21px] font-extrabold text-ink">{s.name}</span>
              )}
              <p className="text-[15px] text-muted">
                {s.kind}
                {'status' in s && <span className="text-blue">{`, ${s.status.toLowerCase()}`}</span>}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Link to="/webmaster#realisations" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-blue hover:text-blue-dark">
        {t.more}
        <span aria-hidden="true">›</span>
      </Link>
    </SectionRow>
  )
}
