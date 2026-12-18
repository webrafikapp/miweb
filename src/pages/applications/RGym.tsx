import { ButtonA } from '../../components/ui/Button'
import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import { mailtoLink } from '../../lib/links'

export function RGym() {
  const t = fr.applications.rgym
  return (
    <SectionRow label="R-GYM" labelledBy="rgym-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <h2 id="rgym-title" className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-relaxed text-[#2e3036]">{t.text}</p>
          <p className="mt-6 font-semibold">{t.license}</p>
          <p className="mt-1 text-[15px] text-muted">{t.tech}</p>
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
              width={i === 0 ? 1400 : 1000}
              height={i === 0 ? 751 : 538}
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
