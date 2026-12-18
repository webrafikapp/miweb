import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { LineIcon, type LineIconName } from '../../components/icons/line'
import { MiniArt, type ArtName } from '../../components/illustrations/MiniArt'
import { AnimatedNumber } from '../../components/ui/AnimatedNumber'
import { WhatsAppButton } from '../../components/ui/Button'
import { H2, SectionRow, card } from '../../components/ui/Section'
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

const ART: Record<string, ArtName> = { vitrine: 'vitrine', ecommerce: 'ecommerce', portfolio: 'portfolio', blog: 'blog' }
const ICON: Record<string, LineIconName> = {
  template: 'layers',
  surMesure: 'palette',
  premium: 'sparkles',
  basique: 'search',
  avance: 'rocket',
  multilingue: 'languages',
  reservation: 'calendar',
  membre: 'lock',
}

function deltaLabel(d: number) {
  if (d === 0) return 'Inclus'
  return `${d > 0 ? '+' : '−'}${formatMAD(Math.abs(d))}`
}

const focusRing =
  'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue'

/** Site type: a card with a drawing of that kind of site and its full price. */
function TypeCard({ option, checked, onChange }: { option: Option<string>; checked: boolean; onChange: () => void }) {
  return (
    <label className="relative block cursor-pointer">
      <input type="radio" name="type" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`block h-full rounded-[16px] bg-white p-2.5 transition-[border-color,box-shadow] duration-200 ${focusRing} ${
          checked ? 'border-2 border-blue shadow-[0_12px_30px_-18px_rgba(35,64,232,.6)]' : 'border border-line hover:border-[#cfd6fb]'
        }`}
      >
        <MiniArt name={ART[option.id]} compact active={checked} />
        <span className="mx-1 mt-2.5 block font-display text-[15px] font-extrabold">{option.label}</span>
        <span className={`mx-1 mb-1 block text-[14px] font-semibold ${checked ? 'text-blue' : 'text-muted'}`}>
          {formatMAD(BASE_PRICE + option.delta)}
        </span>
      </span>
    </label>
  )
}

/** Design, SEO and extras: a card with an icon, the price change and what it includes. */
function OptionCard({
  type,
  name,
  option,
  checked,
  onChange,
}: {
  type: 'radio' | 'checkbox'
  name: string
  option: Option<string>
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="relative block cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`block h-full rounded-[16px] p-4 transition-[border-color,background-color] duration-200 ${focusRing} ${
          checked ? 'border-2 border-blue bg-[#f5f7ff]' : 'border border-line bg-white hover:border-[#cfd6fb]'
        }`}
      >
        <span className="flex items-start justify-between gap-3">
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-[12px] ${checked ? 'bg-blue text-white' : 'bg-[#eef1fe] text-blue'}`}
          >
            <LineIcon name={ICON[option.id]} size={20} />
          </span>
          <span className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${option.delta ? 'bg-white text-ink ring-1 ring-line' : 'text-muted'}`}>
            {deltaLabel(option.delta)}
          </span>
        </span>
        <span className="mt-3 flex items-start gap-2">
          {type === 'checkbox' && (
            <span
              aria-hidden="true"
              className={`mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] ${checked ? 'bg-blue text-white' : 'border-2 border-[#c4c6cc]'}`}
            >
              {checked && <LineIcon name="check" size={12} strokeWidth={3} />}
            </span>
          )}
          <span className="font-semibold leading-snug text-ink">{option.label}</span>
        </span>
        {option.hint && <span className="mt-1 block text-[14px] leading-snug text-muted">{option.hint}</span>}
      </span>
    </label>
  )
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[14px] font-semibold text-ink">{legend}</legend>
      {children}
    </fieldset>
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

  const label = (key: SingleKey) => (OPTIONS[key] as Option<string>[]).find((o) => o.id === sel[key])!.label
  const summary = [
    label('type'),
    label('pages'),
    label('design'),
    label('seo'),
    ...OPTIONS.extras.filter((o) => sel.extras.includes(o.id)).map((o) => o.label),
  ]

  return (
    <SectionRow id="devis" label={t.label} labelledBy="devis-title" tone="soft">
      <H2 id="devis-title">{t.title}</H2>
      <p className="mt-4 max-w-lg text-[17px] text-muted">{t.text}</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
        <div className={`${card} grid gap-9 p-5 sm:p-7`}>
          <Group legend={t.groups.type}>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {OPTIONS.type.map((o) => (
                <TypeCard key={o.id} option={o} checked={sel.type === o.id} onChange={() => setSingle('type', o.id)} />
              ))}
            </div>
          </Group>

          <Group legend={t.groups.pages}>
            <div className="grid grid-cols-2 gap-1 rounded-[18px] bg-[#f1f2f5] p-1 sm:inline-grid sm:grid-cols-4 sm:rounded-full">
              {OPTIONS.pages.map((o) => (
                <label key={o.id} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="pages"
                    checked={sel.pages === o.id}
                    onChange={() => setSingle('pages', o.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex min-h-11 flex-col items-center justify-center rounded-full px-4 py-1.5 text-center text-[15px] leading-tight transition-colors ${focusRing} ${
                      sel.pages === o.id ? 'bg-white font-semibold text-ink shadow-[0_1px_3px_rgba(11,11,12,.14)]' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {o.label}
                    {o.delta > 0 && <span className="text-[12px] font-normal text-muted">{deltaLabel(o.delta)}</span>}
                  </span>
                </label>
              ))}
            </div>
          </Group>

          {(['design', 'seo'] as const).map((key) => (
            <Group key={key} legend={t.groups[key]}>
              <div className={`grid gap-3 ${key === 'design' ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {(OPTIONS[key] as Option<string>[]).map((o) => (
                  <OptionCard
                    key={o.id}
                    type="radio"
                    name={key}
                    option={o}
                    checked={sel[key] === o.id}
                    onChange={() => setSingle(key, o.id as Selection[typeof key])}
                  />
                ))}
              </div>
            </Group>
          ))}

          <Group legend={t.groups.extras}>
            <div className="grid gap-3 md:grid-cols-3">
              {OPTIONS.extras.map((o) => (
                <OptionCard
                  key={o.id}
                  type="checkbox"
                  name="extras"
                  option={o}
                  checked={sel.extras.includes(o.id)}
                  onChange={() => toggleExtra(o.id)}
                />
              ))}
            </div>
          </Group>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className={`${card} p-6 shadow-[0_24px_48px_-28px_rgba(11,11,12,.3)] sm:p-7`}>
            <div className="@container">
            <p className="text-[14px] text-muted">{t.estimateLabel}</p>
            <p className="mt-1 font-display text-[clamp(1.9rem,15cqi,3.6rem)] font-extrabold leading-tight whitespace-nowrap text-blue">
              <AnimatedNumber value={total} format={format} testId="devis-amount" />
            </p>
            </div>
            <ul aria-label={t.summaryLabel} className="mt-5 grid gap-2 border-t border-line pt-5 text-[15px]">
              {summary.map((s) => (
                <li key={s} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eef1fe] text-blue">
                    <LineIcon name="check" size={12} strokeWidth={3} />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <WhatsAppButton className="mt-6 w-full" label={t.cta} message={buildDevisMessage(sel)} />
            <p className="mt-3 text-center text-[13px] text-muted">{t.note}</p>
          </div>
          <ul className="mt-5 grid gap-3 px-1 text-[14px] leading-relaxed text-muted">
            {(
              [
                ['calendar', t.yearly],
                ['key', t.autonomy],
                ['shield', t.tranquility],
              ] as const
            ).map(([icon, x]) => (
              <li key={x} className="flex gap-2.5">
                <LineIcon name={icon} size={16} className="mt-[3px] shrink-0 text-blue" />
                {x}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </SectionRow>
  )
}
