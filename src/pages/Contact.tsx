import { MailIcon, PinIcon, WhatsAppIcon } from '../components/icons'
import { card } from '../components/ui/Section'
import { SplitTitle } from '../components/ui/SplitTitle'
import { SITE } from '../config/site'
import { fr } from '../content/fr'
import { GREETING, waLink } from '../lib/links'
import { useSeo } from '../lib/useSeo'
import { ContactForm } from './contact/ContactForm'

export default function Contact() {
  useSeo('contact')
  const c = fr.contact
  return (
    <div className="px-5 pb-24 pt-32 sm:px-9 md:pt-40">
      <div className="mx-auto grid max-w-[1240px] gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <SplitTitle
            text={c.title}
            className="font-display text-[clamp(2.2rem,5.6vw,4.2rem)] font-extrabold leading-[0.98]"
          />
          <p className="fade-late mt-7 max-w-md text-[18px] leading-relaxed text-muted">{c.text}</p>

          <dl className="mt-10 grid gap-3">
            <div className={`${card} flex items-center gap-4 p-5`}>
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#e7f9ee] text-[#16a34a]">
                <WhatsAppIcon />
              </span>
              <div className="min-w-0">
              <dt className="text-[13px] text-muted">{c.whatsappTitle}</dt>
              <dd>
                <a
                  href={waLink(GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold hover:text-blue"
                >
                  {SITE.whatsappDisplay}
                </a>
              </dd>
              </div>
            </div>
            <div className={`${card} flex items-center gap-4 p-5`}>
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#eef1fe] text-blue">
                <MailIcon />
              </span>
              <div className="min-w-0">
              <dt className="text-[13px] text-muted">{c.emailTitle}</dt>
              <dd className="text-[18px]">
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-blue">
                  {SITE.email}
                </a>
              </dd>
              </div>
            </div>
            <div className={`${card} flex items-center gap-4 p-5`}>
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#eef1fe] text-blue">
                <PinIcon />
              </span>
              <div className="min-w-0">
              <dt className="text-[13px] text-muted">{c.locationTitle}</dt>
              <dd className="text-[18px]">{fr.footer.location}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className={`${card} self-start p-6 shadow-[0_24px_48px_-28px_rgba(11,11,12,.25)] sm:p-8`}>
          <h2 className="mb-6 font-display text-[24px] font-extrabold">{c.form.title}</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
