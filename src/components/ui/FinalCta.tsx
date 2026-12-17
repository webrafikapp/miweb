import { WhatsAppButton } from './Button'

export function FinalCta({ title, text, cta, message }: { title: string; text?: string; cta: string; message: string }) {
  return (
    <section className="px-5 sm:px-9">
      <div className="mx-auto max-w-[1240px] border-t border-ink py-20 md:py-28">
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.02]">{title}</h2>
        {text && <p className="mt-6 max-w-lg text-[18px] text-muted">{text}</p>}
        <WhatsAppButton className="mt-9" label={cta} message={message} />
      </div>
    </section>
  )
}
