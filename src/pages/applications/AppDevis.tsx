import { useState } from 'react'
import { WhatsAppIcon } from '../../components/icons'
import { buttonClasses } from '../../components/ui/Button'
import { H2, Section } from '../../components/ui/Section'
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

const chip =
  'cursor-pointer rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-[15px] transition-colors hover:border-violet/50 peer-checked:border-violet peer-checked:bg-[linear-gradient(90deg,rgba(34,211,238,.14),rgba(139,92,246,.22))] peer-focus-visible:ring-2 peer-focus-visible:ring-cyan block'

export function AppDevis() {
  const t = fr.applications.devis
  const [type, setType] = useState<AppType | null>(null)
  const [formats, setFormats] = useState<AppFormat[]>([])
  const [activity, setActivity] = useState('')
  const [showError, setShowError] = useState(false)

  const href = type ? waLink(buildAppDevisMessage({ type, formats, activity })) : '#devis-app'

  return (
    <Section id="devis-app" labelledBy="devis-app-title">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet/15 blur-3xl" />
        <H2 id="devis-app-title">{t.title}</H2>
        <p className="mt-4 text-muted">{t.text}</p>

        <fieldset className="mt-9">
          <legend className="mb-3 text-[14px] font-semibold">{t.typeLabel}</legend>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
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
                <span className={chip}>{o.label}</span>
              </label>
            ))}
          </div>
          {showError && !type && (
            <p role="alert" className="mt-3 text-[14px] text-pink">
              {t.chooseType}
            </p>
          )}
        </fieldset>

        <fieldset className="mt-8">
          <legend className="mb-3 text-[14px] font-semibold">{t.formatLabel}</legend>
          <div className="flex flex-wrap gap-2.5">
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
                <span className={chip}>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8">
          <label htmlFor="app-activity" className="mb-3 block text-[14px] font-semibold">
            {t.activityLabel}
          </label>
          <textarea
            id="app-activity"
            rows={2}
            maxLength={ACTIVITY_MAX}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder={t.activityPlaceholder}
            className="w-full max-w-2xl rounded-xl border border-line bg-night/60 px-4 py-3 text-[15px] text-text placeholder:text-muted/60 focus:border-violet focus:outline-none"
          />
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
          className={`${buttonClasses('whatsapp')} mt-8 ${type ? '' : 'opacity-60'}`}
        >
          <WhatsAppIcon width={20} height={20} />
          {t.cta}
        </a>
      </div>
    </Section>
  )
}
