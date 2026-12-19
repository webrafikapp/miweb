import { buttonClasses, WaDot } from './Button'
import { waLink } from '../../lib/links'

/** Closing call to action of each page: full-bleed Earth photo under a dark overlay, centred stack, one orange button. */
export function FinalCta({ title, text, cta, message }: { title: string; text?: string; cta: string; message: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-onyx px-5 text-ivory sm:px-9">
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
      <div className="mx-auto max-w-[640px] py-32 text-center md:py-40">
        <h2 className="font-wide text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.1]">{title}</h2>
        {text && <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-[1.35]">{text}</p>}
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`${buttonClasses('primary')} mt-10`}>
          <WaDot />
          {cta}
        </a>
      </div>
    </section>
  )
}
