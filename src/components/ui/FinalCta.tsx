import { WhatsAppButton } from './Button'

export function FinalCta({ title, text, cta, message }: { title: string; text?: string; cta: string; message: string }) {
  return (
    <section className="relative overflow-x-clip px-5 py-24 sm:px-8 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[90px]" />
      <div className="relative mx-auto max-w-[760px] text-center">
        <h2 className="font-display text-[clamp(1.5rem,3.6vw,2.6rem)] leading-tight">{title}</h2>
        {text && <p className="mx-auto mt-5 max-w-lg text-[17px] text-muted">{text}</p>}
        <WhatsAppButton className="mt-9 px-7 py-4 text-base" label={cta} message={message} />
      </div>
    </section>
  )
}
