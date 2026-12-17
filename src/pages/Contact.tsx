import { MailIcon, PinIcon, WhatsAppIcon } from '../components/icons'
import { SITE } from '../config/site'
import { fr } from '../content/fr'
import { GREETING, waLink } from '../lib/links'
import { useSeo } from '../lib/useSeo'
import { ContactForm } from './contact/ContactForm'

export default function Contact() {
  useSeo('contact')
  const c = fr.contact
  return (
    <section className="relative overflow-x-clip px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <div className="pointer-events-none absolute left-[-10%] top-20 h-[420px] w-[520px] rounded-full bg-violet/15 blur-[100px]" />
      <div className="relative mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,4.6vw,3.2rem)] leading-[1.15]">{c.title}</h1>
          <p className="mt-6 max-w-md text-[17px] text-muted">{c.text}</p>

          <a
            href={waLink(GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 flex items-center gap-5 rounded-3xl bg-whatsapp p-6 text-whatsapp-ink transition hover:brightness-105"
          >
            <WhatsAppIcon width={40} height={40} />
            <span>
              <span className="block text-[14px] font-semibold opacity-80">{c.whatsappTitle}</span>
              <span className="block font-display text-[clamp(1.1rem,2.4vw,1.5rem)]">{SITE.whatsappDisplay}</span>
              <span className="mt-1 block text-[14px] font-semibold underline underline-offset-4">{c.whatsappCta}</span>
            </span>
          </a>

          <dl className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <MailIcon className="mt-0.5 text-cyan" />
              <div>
                <dt className="text-[13px] text-muted">{c.emailTitle}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="text-text hover:underline">
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <PinIcon className="mt-0.5 text-cyan" />
              <div>
                <dt className="text-[13px] text-muted">{c.locationTitle}</dt>
                <dd className="text-text">{fr.footer.location}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-line bg-surface/60 p-6 backdrop-blur sm:p-9">
          <h2 className="mb-7 font-display text-xl">{c.form.title}</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
