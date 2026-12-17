import { useCallback, useMemo, useState } from 'react'
import { AnimatedNumber } from '../../components/ui/AnimatedNumber'
import { WhatsAppButton } from '../../components/ui/Button'
import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import {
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
  if (d === 0) return 'inclus'
  return `${d > 0 ? '+' : '−'}${formatMAD(Math.abs(d))}`
}

function Chip({
  type,
  name,
  checked,
  onChange,
  option,
}: {
  type: 'radio' | 'checkbox'
  name: string
  checked: boolean
  onChange: () => void
  option: Option<string>
}) {
  return (
    <label className="relative block cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex h-full flex-col gap-1 rounded-xl border border-line bg-white/[0.03] px-4 py-3 transition-colors duration-200 hover:border-violet/50 peer-checked:border-violet peer-checked:bg-[linear-gradient(90deg,rgba(34,211,238,.14),rgba(139,92,246,.22))] peer-focus-visible:ring-2 peer-focus-visible:ring-cyan">
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-semibold text-text">{option.label}</span>
          <span className="shrink-0 text-[12px] text-muted">{deltaLabel(option.delta)}</span>
        </span>
        {option.hint && <span className="text-[13px] text-muted">{option.hint}</span>}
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

  const singles: { key: SingleKey; cols: string }[] = [
    { key: 'type', cols: 'sm:grid-cols-2' },
    { key: 'pages', cols: 'grid-cols-2' },
    { key: 'design', cols: '' },
    { key: 'seo', cols: 'sm:grid-cols-2' },
  ]

  return (
    <Section id="devis" labelledBy="devis-title">
      <H2 id="devis-title">{t.title}</H2>
      <p className="mt-4 max-w-lg text-muted">{t.text}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
        <div className="space-y-9">
          {singles.map(({ key, cols }) => (
            <fieldset key={key}>
              <legend className="mb-3 text-[14px] font-semibold text-text">{t.groups[key]}</legend>
              <div className={`grid gap-2.5 ${cols}`}>
                {(OPTIONS[key] as Option<string>[]).map((o) => (
                  <Chip
                    key={o.id}
                    type="radio"
                    name={key}
                    option={o}
                    checked={sel[key] === o.id}
                    onChange={() => setSingle(key, o.id as Selection[typeof key])}
                  />
                ))}
              </div>
            </fieldset>
          ))}
          <fieldset>
            <legend className="mb-3 text-[14px] font-semibold text-text">{t.groups.extras}</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {OPTIONS.extras.map((o) => (
                <Chip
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

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-7 backdrop-blur">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet/20 blur-3xl" />
            <p className="text-[13px] text-muted">{t.estimateLabel}</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,2.6rem)] leading-none">
              <AnimatedNumber value={total} format={format} className="text-gradient" testId="devis-amount" />
            </p>
            <p className="mt-4 text-[13px] text-muted">{t.note}</p>
            <WhatsAppButton className="mt-6 w-full" label={t.cta} message={buildDevisMessage(sel)} />
            <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[13px] leading-relaxed text-muted">
              <li>{t.yearly}</li>
              <li>{t.autonomy}</li>
              <li>{t.tranquility}</li>
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
