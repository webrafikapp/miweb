import { BrowserFrame } from './mockups/BrowserFrame'
import { H2, SectionRow } from './ui/Section'
import { fr } from '../content/fr'

/** Websites I really built, with a live link and a full-page capture that scrolls on hover. */
export function RealWork() {
  const t = fr.work
  return (
    <SectionRow label={t.label} labelledBy="work-title">
      <H2 id="work-title">{t.title}</H2>
      <p className="mt-4 text-[16px] text-muted">{t.text}</p>
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
        {t.items.map((s) => (
          <article key={s.url} className="min-w-0">
            <BrowserFrame url={s.url} label={`${s.name}, ${s.url}`} still={'status' in s}>
              <img
                src={s.image}
                alt={`Capture du site ${s.name}`}
                width={760}
                loading="lazy"
                decoding="async"
                className={'status' in s ? 'block h-[340px] w-full object-cover object-left-top sm:h-[380px]' : 'block h-auto w-full'}
              />
            </BrowserFrame>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
              <h3 className="font-display text-[22px] font-extrabold text-ink">{s.name}</h3>
              {'status' in s && <span className="text-[14px] text-blue">{s.status}</span>}
            </div>
            <p className="mt-2 max-w-[52ch] text-[16px] text-muted">{s.text}</p>
            {'href' in s && (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.visit} ${s.name} (nouvel onglet)`}
                className="mt-3 inline-flex min-h-11 items-center text-[16px] font-medium text-blue underline decoration-1 underline-offset-4 hover:text-blue-dark"
              >
                {t.visit}
              </a>
            )}
          </article>
        ))}
      </div>
      <p className="mt-10 text-[15px] text-muted">{t.also}</p>
    </SectionRow>
  )
}
