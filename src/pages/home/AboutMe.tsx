import { WhatsAppButton } from '../../components/ui/Button'
import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function AboutMe() {
  const t = fr.home.about
  return (
    <SectionRow label={t.label} labelledBy="about-title">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-14">
        <img
          src="/images/rafik.webp"
          alt={t.alt}
          width={800}
          height={1078}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full max-w-[420px] object-cover object-[50%_18%]"
        />
        <div>
          <h2 id="about-title" className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.05]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-[#2e3036]">{t.p1}</p>
          <p className="mt-4 max-w-[34rem] text-[18px] leading-relaxed text-[#2e3036]">{t.p2}</p>
          <WhatsAppButton className="mt-9" label={t.cta} message={t.message} />
        </div>
      </div>
    </SectionRow>
  )
}
