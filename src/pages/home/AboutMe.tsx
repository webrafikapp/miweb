import { WhatsAppButton } from '../../components/ui/Button'
import { Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function AboutMe() {
  const t = fr.home.about
  return (
    <Section labelledBy="about-title">
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-3xl">
          <div className="absolute -left-10 top-0 h-72 w-72 rounded-full bg-violet/25 blur-3xl" />
          <img
            src="/images/rafik.webp"
            alt={t.alt}
            width={800}
            height={1077}
            loading="lazy"
            decoding="async"
            className="relative h-full w-full object-cover object-[50%_20%] [filter:saturate(.9)_brightness(.94)]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 60%, rgba(4,6,15,.85) 100%), linear-gradient(0deg, #04060f 0%, transparent 32%), radial-gradient(ellipse at 45% 35%, transparent 40%, rgba(4,6,15,.7) 90%)',
            }}
          />
        </div>
        <div>
          <h2 id="about-title" className="font-display text-[clamp(1.4rem,3vw,2.1rem)] leading-[1.28]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-muted">{t.p1}</p>
          <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-muted">{t.p2}</p>
          <WhatsAppButton
            className="mt-8"
            label={t.cta}
            message="Bonjour GoWebs, je souhaite parler de mon projet avec Rafik."
          />
        </div>
      </div>
    </Section>
  )
}
