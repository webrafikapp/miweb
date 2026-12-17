import { useState } from 'react'
import { WaDot, buttonClasses } from '../../components/ui/Button'
import { H2, SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import {
  ACTIVITY_MAX,
  APP_FORMATS,
  APP_TYPES,
  buildAppDevisMessage,
  type AppFormat,
  type AppType,
} from '../../features/app-devis/message'
import { waLink } from '../../lib/links'

const word =
  'inline-block border-b-2 border-transparent pb-1 text-[17px] text-muted transition-colors hover:text-ink peer-checked:border-blue peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-blue cursor-pointer'

export function AppDevis() {
  const t = fr.applications.devis
  const [type, setType] = useState<AppType | null>(null)
  const [formats, setFormats] = useState<AppFormat[]>([])
  const [activity, setActivity] = useState('')
  const [showError, setShowError] = useState(false)

  const href = type ? waLink(buildAppDevisMessage({ type, formats, activity })) : '#devis-app'

  return (
    <SectionRow id="devis-app" label={t.label} labelledBy="devis-app-title">
      <H2 id="devis-app-title">{t.title}</H2>
      <p className="mt-4 text-[17px] text-muted">{t.text}</p>

      <div className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
        <fieldset className="py-5">
          <legend className="float-left mb-3 w-full text-[13px] text-muted">{t.typeLabel}</legend>
          <div className="clear-left flex flex-wrap gap-x-6 gap-y-3">
            {APP_TYPES.map((o) => (
              <label key={o.id} className="relative">
                <input
                  type="radio"
                  name="app-type"
                  className="peer sr-only"
                  checked={type === o.id}
                  onChange={() => {
                    setType(o.id)
                    setShowError(false)
                  }}
                />
                <span className={word}>{o.label}</span>
              </label>
            ))}
          </div>
          {showError && !type && (
            <p role="alert" className="mt-3 text-[14px] text-error">
              {t.chooseType}
            </p>
          )}
        </fieldset>

        <fieldset className="py-5">
          <legend className="float-left mb-3 w-full text-[13px] text-muted">{t.formatLabel}</legend>
          <div className="clear-left flex flex-wrap gap-x-6 gap-y-3">
            {APP_FORMATS.map((o) => (
              <label key={o.id} className="relative">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={formats.includes(o.id)}
                  onChange={() =>
                    setFormats((f) => (f.includes(o.id) ? f.filter((x) => x !== o.id) : [...f, o.id]))
                  }
                />
                <span className={word}>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="py-5">
          <label htmlFor="app-activity" className="mb-3 block text-[13px] text-muted">
            {t.activityLabel}
          </label>
          <textarea
            id="app-activity"
            rows={2}
            maxLength={ACTIVITY_MAX}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder={t.activityPlaceholder}
            className="w-full border-b border-ink bg-transparent py-2 text-[17px] text-ink placeholder:text-[#6b6e76] focus:border-blue focus:shadow-[0_1px_0_0_#2340e8] focus:outline-none"
          />
        </div>
      </div>

      <a
        href={href}
        aria-disabled={!type}
        {...(type ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={(e) => {
          if (!type) {
            e.preventDefault()
            setShowError(true)
          }
        }}
        className={`${buttonClasses('whatsapp')} mt-9 ${type ? '' : 'opacity-50'}`}
      >
        <WaDot />
        {t.cta}
      </a>
    </SectionRow>
  )
}
