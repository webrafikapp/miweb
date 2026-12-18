import { WhatsAppButton } from './Button'

export function FinalCta({ title, text, cta, message }: { title: string; text?: string; cta: string; message: string }) {
  return (
    <section className="px-5 py-16 sm:px-9 md:py-24">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white sm:px-12 md:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(35,64,232,.55),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 left-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(35,64,232,.25),transparent)]"
        />
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.02]">{title}</h2>
        {text && <p className="mt-6 max-w-lg text-[18px] text-[#c9cbd1]">{text}</p>}
        <WhatsAppButton className="mt-9" variant="light" label={cta} message={message} />
      </div>
    </section>
  )
}
