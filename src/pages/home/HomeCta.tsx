import { fr } from '../../content/fr'
import { waLink } from '../../lib/links'
import { WaDot } from '../../components/ui/Button'
import { Display, Reveal, pillPrimary } from './night'

/** Closing call to action: full-bleed Earth photo under a dark overlay, centred stack. */
export function HomeCta() {
  const c = fr.home.finalCta
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-onyx px-5 text-ivory sm:px-9">
      <img
        src="/images/hero/terre-back-1280.webp"
        srcSet="/images/hero/terre-back-1280.webp 1280w, /images/hero/terre-back-2560.webp 2560w"
        sizes="100vw"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_85%] opacity-80"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#171721_0%,rgba(23,23,33,.45)_40%,rgba(23,23,33,.8)_100%)]" />
      <div className="mx-auto max-w-[640px] py-32 text-center md:py-44">
        <Reveal>
          <Display id="cta-title" className="text-[clamp(2.5rem,5.4vw,4.05rem)]">
            {c.title}
          </Display>
          <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-[1.35] text-ivory">{c.text}</p>
          <a href={waLink(c.message)} target="_blank" rel="noopener noreferrer" className={`${pillPrimary} mt-10`}>
            <WaDot />
            {c.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
