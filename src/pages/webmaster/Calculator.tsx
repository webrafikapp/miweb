import { useCallback, useMemo, useState } from 'react'
import { AnimatedNumber } from '../../components/ui/AnimatedNumber'
import { WhatsAppButton } from '../../components/ui/Button'
import { H2, SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import {
  BASE_PRICE,
  DEFAULT_SELECTION,
  OPTIONS,
  buildDevisMessage,
  computeTotal,
  formatMAD,
  type Extra,
  type Option,
  type Selection,
} from '../../features/calculator/pricing'

type SingleKey = 'type' | 'pages' | 'design' | 'seo'

function deltaLabel(d: number) {
  if (d === 0) return ''
  return `${d > 0 ? '+' : '−'}${formatMAD(Math.abs(d)).replace('\u00a0MAD', '')}`
}

/** A choice shown as a word; underlined in blue when selected. */
function Choice({
  type,
  name,
  checked,
  onChange,
  option,
  fullPrice = false,
}: {
  type: 'radio' | 'checkbox'
  name: string
  checked: boolean
  onChange: () => void
  option: Option<string>
  /** Show the full price (base + delta) instead of the difference. */
  fullPrice?: boolean
}) {
  const extra = fullPrice ? formatMAD(BASE_PRICE + option.delta) : deltaLabel(option.delta)
  return (
    <label className="relative cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="inline-flex items-baseline gap-1.5 border-b-2 border-transparent pb-1 text-[17px] text-muted transition-colors hover:text-ink peer-checked:border-blue peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-blue">
        {type === 'checkbox' && (
          <span
            aria-hidden="true"
            className={`mr-1 inline-block h-3 w-3 translate-y-[1px] border ${checked ? 'border-blue bg-blue' : 'border-muted'}`}
          />
        )}
        {option.label}
        {extra && <span className="text-[13px] text-muted">{extra}</span>}
      </span>
    </label>
  )
}

export function Calculator() {
  const t = fr.webmaster.calculator
  const [sel, setSel] = useState<Selection>(DEFAULT_SELECTION)
  const total = useMemo(() => computeTotal(sel), [sel])
  const format = useCallback((n: number) => formatMAD(n), [])

  const setSingle = <K extends SingleKey>(key: K, id: Selection[K]) => setSel((s) => ({ ...s, [key]: id }))
  const toggleExtra = (id: Extra) =>
    setSel((s) => ({ ...s, extras: s.extras.includes(id) ? s.extras.filter((e) => e !== id) : [...s.extras, id] }))

  const singles: SingleKey[] = ['type', 'pages', 'design', 'seo']

  return (
    <SectionRow id="devis" label={t.label} labelledBy="devis-title">
      <H2 id="devis-title">{t.title}</H2>
      <p className="mt-4 max-w-lg text-[17px] text-muted">{t.text}</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="divide-y divide-line border-y border-line">
          {singles.map((key) => (
            <fieldset key={key} className="py-5">
              <legend className="float-left mb-3 w-full text-[13px] text-muted">{t.groups[key]}</legend>
              <div className="clear-left flex flex-wrap gap-x-6 gap-y-3">
                {(OPTIONS[key] as Option<string>[]).map((o) => (
                  <Choice
                    key={o.id}
                    type="radio"
                    name={key}
                    option={o}
                    fullPrice={key === 'type'}
                    checked={sel[key] === o.id}
                    onChange={() => setSingle(key, o.id as Selection[typeof key])}
                  />
                ))}
              </div>
              {(() => {
                const hint = (OPTIONS[key] as Option<string>[]).find((o) => o.id === sel[key])?.hint
                return hint ? <p className="mt-3 text-[14px] text-muted">{hint}</p> : null
              })()}
            </fieldset>
          ))}
          <fieldset className="py-5">
            <legend className="float-left mb-3 w-full text-[13px] text-muted">{t.groups.extras}</legend>
            <div className="clear-left flex flex-wrap gap-x-6 gap-y-3">
              {OPTIONS.extras.map((o) => (
                <Choice
                  key={o.id}
                  type="checkbox"
                  name="extras"
                  option={o}
                  checked={sel.extras.includes(o.id)}
                  onChange={() => toggleExtra(o.id)}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="@container lg:sticky lg:top-28 lg:self-start">
          <p className="text-[13px] text-muted">{t.estimateLabel}</p>
          <p className="mt-2 font-display text-[clamp(2.2rem,15cqi,4.4rem)] font-extrabold leading-none whitespace-nowrap text-blue">
            <AnimatedNumber value={total} format={format} testId="devis-amount" />
          </p>
          <p className="mt-4 text-[14px] text-muted">{t.note}</p>
          <WhatsAppButton className="mt-7" label={t.cta} message={buildDevisMessage(sel)} />
          <ul className="mt-9 space-y-3 border-t border-line pt-6 text-[14px] leading-relaxed text-muted">
            <li>{t.yearly}</li>
            <li>{t.autonomy}</li>
            <li>{t.tranquility}</li>
          </ul>
        </aside>
      </div>
    </SectionRow>
  )
}
