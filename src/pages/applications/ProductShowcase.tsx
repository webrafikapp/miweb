import { ButtonA } from '../../components/ui/Button'
import { LineIcon } from '../../components/icons/line'
import { SectionRow } from '../../components/ui/Section'
import { Tilt } from '../../components/ui/Tilt'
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
          <h2 id={titleId} className="font-wide text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-relaxed text-ash">{t.text}</p>
          {t.license && <p className="mt-6 font-semibold">{t.license}</p>}
          {t.tech && <p className="mt-1 text-[15px] text-muted">{t.tech}</p>}
          <ButtonA href={mailtoLink(t.mailSubject, t.mailBody)} external={false} variant="whatsapp" className="mt-8">
            {t.cta}
          </ButtonA>
        </div>
        <ul className="grid content-start gap-3 rounded-[20px] bg-soft p-4 sm:grid-cols-2 sm:p-5">
          {t.features.map((f) => (
            <li key={f} className="flex gap-3 rounded-[14px] bg-graphite p-4 text-[15px] leading-snug">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ivory text-onyx">
                <LineIcon name="check" size={13} strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      {/* Real screenshots, floating at a 3D tilt: one large, two smaller leaning the other way. */}
      <div className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {t.shots.map((s, i) => (
          <figure key={s.src} className={i === 0 ? 'md:col-span-2 md:px-[6%]' : ''}>
            <Tilt rest={i === 0 ? { x: 8, y: -9 } : i === 1 ? { x: 6, y: 12 } : { x: 6, y: -12 }}>
              <img
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full bg-[#2b2b2b]"
              />
            </Tilt>
            <figcaption className="mt-6 text-[15px] text-muted">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-muted">{t.shotsNote}</p>
    </SectionRow>
  )
}
