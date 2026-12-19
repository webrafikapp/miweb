import { LineIcon, type LineIconName } from '../../components/icons/line'
import { H2, SectionRow, card } from '../../components/ui/Section'
import { fr } from '../../content/fr'

const DELAY_ICONS: LineIconName[] = ['globe', 'cart', 'rocket']

export function Info() {
  const w = fr.webmaster
  return (
    <>
      <SectionRow label={w.included.label} labelledBy="included-title">
        <H2 id="included-title">{w.included.title}</H2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {w.included.items.map((i) => (
            <li key={i} className={`${card} flex items-start gap-3 p-5 text-[16px] leading-snug`}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ivory text-onyx">
                <LineIcon name="check" size={15} strokeWidth={3} />
              </span>
              {i}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-[15px] text-muted">{w.included.other}</p>
      </SectionRow>

      <SectionRow label={w.payment.label} labelledBy="payment-title" tone="soft">
        <H2 id="payment-title">{w.payment.title}</H2>
        <div className={`${card} mt-10 p-5 sm:p-8`}>
          {/* one bar, split in the real proportions of the three payments */}
          <div aria-hidden="true" className="flex h-3 gap-1.5 overflow-hidden rounded-full">
            {w.payment.steps.map((s, i) => (
              <span key={s.title} className="rounded-full" style={{ flex: parseInt(s.pct), background: ['#ededf3', '#a4a4b3', '#5c5c6c'][i] }} />
            ))}
          </div>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            {w.payment.steps.map((s) => (
              <li key={s.title}>
                <p className="font-wide text-[48px] leading-none text-blue">{s.pct}</p>
                <p className="mt-3 font-semibold">{s.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-obsidian px-4 py-2 text-[15px] font-medium text-ivory">
            <LineIcon name="tag" size={16} />
            {w.payment.discount}
          </p>
        </div>
      </SectionRow>

      <SectionRow label={w.practical.label} labelledBy="practical-title">
        <H2 id="practical-title">{w.practical.title}</H2>
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {w.delays.items.map((d, i) => (
            <div key={d.label} className={`${card} p-6`}>
              <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-obsidian text-blue">
                <LineIcon name={DELAY_ICONS[i]} size={21} />
              </span>
              <dt className="mt-5 text-[15px] text-muted">{d.label}</dt>
              <dd className="mt-1 font-wide text-[22px] leading-tight">{d.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className={`${card} flex gap-4 p-6`}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-ivory text-onyx">
              <LineIcon name="lifebuoy" size={21} />
            </span>
            <div>
              <h3 className="font-wide text-[19px]">{w.after.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.after.text}</p>
            </div>
          </div>
          <div className={`${card} p-6`}>
            <h3 className="flex items-center gap-2 font-wide text-[19px]">
              <LineIcon name="code" size={19} className="text-blue" />
              {w.tech.title}
            </h3>
            <p className="mt-2 text-[15px] text-muted">{w.tech.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {w.tech.items.map((x) => (
                <li key={x} className="rounded-full border border-line bg-soft px-3 py-1.5 text-[14px] font-semibold">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionRow>
    </>
  )
}
