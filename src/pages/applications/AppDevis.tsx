import { useState } from 'react'
import { WaDot, buttonClasses } from '../../components/ui/Button'
import { LineIcon, type LineIconName } from '../../components/icons/line'
import { H2, SectionRow, card } from '../../components/ui/Section'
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

const TYPE_ICON: Record<AppType, LineIconName> = {
  gym: 'dumbbell',
  pharmacie: 'pill',
  pointDeVente: 'box',
  restaurant: 'utensils',
  entreprise: 'briefcase',
  webMobile: 'phone',
  autre: 'dots',
}
const FORMAT_ICON: Record<AppFormat, LineIconName> = { ordinateur: 'monitor', web: 'globe', mobile: 'phone' }

/** Selectable tile: icon + label, blue border and tinted background when chosen. */
const tile =
  'flex min-h-12 cursor-pointer items-center gap-3 rounded-[14px] border border-line bg-white px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:border-[#cfd6fb] peer-checked:border-2 peer-checked:border-blue peer-checked:bg-[#f5f7ff] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue'
const tileIcon = 'grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#eef1fe] text-blue'

export function AppDevis() {
  const t = fr.applications.devis
  const [type, setType] = useState<AppType | null>(null)
  const [formats, setFormats] = useState<AppFormat[]>([])
  const [activity, setActivity] = useState('')
  const [showError, setShowError] = useState(false)

  const href = type ? waLink(buildAppDevisMessage({ type, formats, activity })) : '#devis-app'

  return (
    <SectionRow id="devis-app" label={t.label} labelledBy="devis-app-title" tone="soft">
      <H2 id="devis-app-title">{t.title}</H2>
      <p className="mt-4 text-[17px] text-muted">{t.text}</p>

      <div className={`${card} mt-10 grid max-w-4xl gap-9 p-5 sm:p-8`}>
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-ink">{t.typeLabel}</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                <span className={tile}>
                  <span aria-hidden="true" className={tileIcon}>
                    <LineIcon name={TYPE_ICON[o.id]} size={18} />
                  </span>
                  {o.label}
                </span>
              </label>
            ))}
          </div>
          {showError && !type && (
            <p role="alert" className="mt-3 text-[14px] text-error">
              {t.chooseType}
            </p>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-ink">{t.formatLabel}</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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
                <span className={tile}>
                  <span aria-hidden="true" className={tileIcon}>
                    <LineIcon name={FORMAT_ICON[o.id]} size={18} />
                  </span>
                  {o.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="app-activity" className="mb-3 block text-[14px] font-semibold text-ink">
            {t.activityLabel}
          </label>
          <textarea
            id="app-activity"
            rows={2}
            maxLength={ACTIVITY_MAX}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder={t.activityPlaceholder}
            className="w-full rounded-[14px] border border-line bg-white px-4 py-3 text-[16px] text-ink placeholder:text-[#6b6e76] focus:border-blue focus:shadow-[0_0_0_3px_rgba(35,64,232,.15)] focus:outline-none"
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
        className={`${buttonClasses('whatsapp')} justify-self-start ${type ? '' : 'opacity-50'}`}
      >
        <WaDot />
        {t.cta}
      </a>
      </div>
    </SectionRow>
  )
}
