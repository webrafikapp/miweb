import { ButtonA } from '../../components/ui/Button'
import { SectionRow } from '../../components/ui/Section'
import { mailtoLink } from '../../lib/links'

export type Product = {
  title: string
  text: string
  features: readonly string[]
  license?: string
  tech?: string
  cta: string
  mailSubject: string
  mailBody: string
  shotsNote: string
  shots: readonly { src: string; alt: string; caption: string; width: number; height: number }[]
}

/** One of my own apps: pitch, feature list, demo request by email, real screenshots. */
export function ProductShowcase({ id, label, t }: { id: string; label: string; t: Product }) {
  const titleId = `${id}-title`
  return (
    <SectionRow label={label} labelledBy={titleId}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <h2 id={titleId} className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-relaxed text-[#2e3036]">{t.text}</p>
          {t.license && <p className="mt-6 font-semibold">{t.license}</p>}
          {t.tech && <p className="mt-1 text-[15px] text-muted">{t.tech}</p>}
          <ButtonA href={mailtoLink(t.mailSubject, t.mailBody)} external={false} className="mt-8">
            {t.cta}
          </ButtonA>
        </div>
        <ul className="border-t border-ink">
          {t.features.map((f) => (
            <li key={f} className="border-b border-line py-4 text-[16px]">
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {t.shots.map((s, i) => (
          <figure key={s.src} className={i === 0 ? 'md:col-span-2' : ''}>
            <img
              src={s.src}
              alt={s.alt}
              width={s.width}
              height={s.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-md border border-line bg-[#2b2b2b] shadow-[0_18px_40px_-24px_rgba(11,11,12,.45)]"
            />
            <figcaption className="mt-3 text-[15px] text-muted">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-muted">{t.shotsNote}</p>
    </SectionRow>
  )
}
