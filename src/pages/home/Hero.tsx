import { useState } from 'react'
import { ButtonLink } from '../../components/ui/Button'
import { SplitTitle } from '../../components/ui/SplitTitle'
import { fr } from '../../content/fr'
import GalaxyCanvas from '../../features/galaxy/GalaxyCanvas'
import type { ShapeName } from '../../features/galaxy/shapes'

export function Hero() {
  const t = fr.home.hero
  const [shape, setShape] = useState<ShapeName>('galaxy')
  return (
    <section className="relative isolate flex flex-col overflow-hidden pt-16 md:min-h-[92svh] md:flex-row md:items-center md:pt-0">
      {/* Phones: the galaxy gets its own band above the text. Desktop: full-bleed behind, on the right. */}
      <GalaxyCanvas className="relative h-[36svh] min-h-[220px] w-full md:absolute md:inset-0 md:-z-10 md:h-auto" onShape={setShape} />
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-16 pt-6 sm:px-9 md:pb-0 md:pt-20">
        <div className="max-w-[540px]">
          <SplitTitle
            text={t.title}
            className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.02] text-ink"
          />
          <div className="fade-late">
            <p className="mt-7 max-w-[470px] text-[17px] leading-relaxed text-muted md:text-[18px]">{t.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink to="/webmaster">{t.ctaWeb}</ButtonLink>
              <ButtonLink to="/applications" variant="link">
                {t.ctaApp}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <p
        aria-hidden="true"
        data-testid="shape-label"
        className="absolute bottom-7 right-28 hidden text-[13px] text-muted md:block"
      >
        {t.shapes[shape]}
      </p>
    </section>
  )
}
