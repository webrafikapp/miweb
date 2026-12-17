import { useState, type FormEvent } from 'react'
import { MailIcon, WhatsAppIcon } from '../../components/icons'
import { buttonClasses } from '../../components/ui/Button'
import { fr } from '../../content/fr'
import { buildContactMessage, projectLabel } from '../../features/contact/message'
import { validateContact, type ContactErrors, type ContactInput, type ProjectType } from '../../features/contact/validate'
import { mailtoLink, waLink } from '../../lib/links'

const field =
  'w-full rounded-xl border bg-night/60 px-4 py-3 text-[15px] text-text placeholder:text-muted/60 focus:border-violet focus:outline-none'

export function ContactForm() {
  const t = fr.contact.form
  const [v, setV] = useState<ContactInput>({ nom: '', telephone: '', type: 'site', message: '' })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const update = <K extends keyof ContactInput>(k: K, val: ContactInput[K]) => {
    const next = { ...v, [k]: val }
    setV(next)
    if (submitted) setErrors(validateContact(next))
  }

  const send = (via: 'whatsapp' | 'email') => {
    setSubmitted(true)
    const e = validateContact(v)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(`c-${Object.keys(e)[0]}`)?.focus()
      return
    }
    const msg = buildContactMessage(v)
    if (via === 'whatsapp') window.open(waLink(msg), '_blank', 'noopener')
    else window.location.assign(mailtoLink(`Projet – ${projectLabel(v.type)}`, msg))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send('whatsapp')
  }

  const err = (k: keyof ContactInput) =>
    errors[k] ? (
      <p id={`c-${k}-err`} className="mt-2 text-[13px] text-pink">
        {errors[k]}
      </p>
    ) : null
  const aria = (k: keyof ContactInput) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `c-${k}-err` : undefined,
  })
  const border = (k: keyof ContactInput) => (errors[k] ? 'border-pink/70' : 'border-line')

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-nom" className="mb-2 block text-[14px] font-semibold">
            {t.nom}
          </label>
          <input
            id="c-nom"
            autoComplete="name"
            value={v.nom}
            onChange={(e) => update('nom', e.target.value)}
            className={`${field} ${border('nom')}`}
            {...aria('nom')}
          />
          {err('nom')}
        </div>
        <div>
          <label htmlFor="c-telephone" className="mb-2 block text-[14px] font-semibold">
            {t.telephone}
          </label>
          <input
            id="c-telephone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="06 00 00 00 00"
            value={v.telephone}
            onChange={(e) => update('telephone', e.target.value)}
            className={`${field} ${border('telephone')}`}
            {...aria('telephone')}
          />
          {err('telephone')}
        </div>
      </div>
      <div>
        <label htmlFor="c-type" className="mb-2 block text-[14px] font-semibold">
          {t.type}
        </label>
        <select
          id="c-type"
          value={v.type}
          onChange={(e) => update('type', e.target.value as ProjectType)}
          className={`${field} border-line`}
        >
          {(Object.keys(t.types) as ProjectType[]).map((k) => (
            <option key={k} value={k} className="bg-surface">
              {t.types[k]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="mb-2 block text-[14px] font-semibold">
          {t.message}
        </label>
        <textarea
          id="c-message"
          rows={5}
          value={v.message}
          onChange={(e) => update('message', e.target.value)}
          className={`${field} ${border('message')}`}
          {...aria('message')}
        />
        {err('message')}
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className={buttonClasses('whatsapp')}>
          <WhatsAppIcon width={20} height={20} />
          {t.sendWhatsapp}
        </button>
        <button type="button" onClick={() => send('email')} className={buttonClasses('ghost')}>
          <MailIcon width={18} height={18} />
          {t.sendEmail}
        </button>
      </div>
    </form>
  )
}
