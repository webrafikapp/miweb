import { useState } from 'react'
import { ButtonLink } from '../../components/ui/Button'
import { Magnetic } from '../../components/ui/Magnetic'
import { SplitTitle } from '../../components/ui/SplitTitle'
import { fr } from '../../content/fr'
import GalaxyCanvas from '../../features/galaxy/GalaxyCanvas'
import type { ShapeName } from '../../features/galaxy/shapes'

export function Hero() {
  const t = fr.home.hero
  const [shape, setShape] = useState<ShapeName>('galaxy')
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden md:items-center">
      <GalaxyCanvas className="absolute inset-0 -z-10" onShape={setShape} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-b from-transparent via-night/85 to-night md:h-40 md:via-transparent" />
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-24 pt-28 sm:px-8 md:pb-0 md:pt-16">
        <div className="max-w-[540px]">
          <SplitTitle
            text={t.title}
            className="font-display text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.18] text-text [text-shadow:0_2px_30px_rgba(4,6,15,.8)]"
          />
          <div className="fade-late">
            <p className="mt-6 max-w-[460px] text-[16px] leading-relaxed text-muted md:text-[17px]">{t.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <ButtonLink to="/webmaster">{t.ctaWeb}</ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink to="/applications" variant="ghost">
                  {t.ctaApp}
                </ButtonLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
      <p
        aria-hidden="true"
        data-testid="shape-label"
        className="absolute bottom-7 right-28 hidden text-[12px] text-muted transition-opacity duration-500 md:block"
      >
        {t.shapes[shape]}
      </p>
    </section>
  )
}
