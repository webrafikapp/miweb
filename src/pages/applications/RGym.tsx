import { MailIcon } from '../../components/icons'
import { ButtonA } from '../../components/ui/Button'
import { Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import { mailtoLink } from '../../lib/links'

export function RGym() {
  const t = fr.applications.rgym
  return (
    <Section labelledBy="rgym-title">
      <div className="grid gap-10 rounded-3xl border border-[#a3e635]/25 bg-[linear-gradient(135deg,rgba(163,230,53,.07),transparent_55%)] p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div>
          <p className="font-display text-[28px] text-[#a3e635]">R-GYM</p>
          <h2 id="rgym-title" className="mt-3 font-display text-[clamp(1.3rem,2.6vw,1.9rem)] leading-snug">
            {t.title}
          </h2>
          <p className="mt-5 text-muted">{t.text}</p>
          <p className="mt-6 font-semibold text-text">{t.license}</p>
          <p className="mt-1 text-[14px] text-muted">{t.tech}</p>
          <ButtonA href={mailtoLink(t.mailSubject, t.mailBody)} external={false} variant="ghost" className="mt-8">
            <MailIcon width={18} height={18} />
            {t.cta}
          </ButtonA>
        </div>
        <ul className="divide-y divide-line self-center border-y border-line">
          {t.features.map((f) => (
            <li key={f} className="flex gap-3 py-4 text-[15px]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a3e635]" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
