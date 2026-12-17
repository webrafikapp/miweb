import { CheckIcon } from '../../components/icons'
import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Info() {
  const w = fr.webmaster
  return (
    <Section labelledBy="included-title">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <H2 id="included-title">{w.included.title}</H2>
          <ul className="mt-8 space-y-4">
            {w.included.items.map((i) => (
              <li key={i} className="flex gap-3 text-[16px]">
                <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-cyan" />
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-muted">{w.included.other}</p>
        </div>

        <div>
          <H2>{w.payment.title}</H2>
          <div className="mt-8 flex overflow-hidden rounded-2xl border border-line">
            {w.payment.steps.map((s, i) => (
              <div
                key={s.title}
                className="border-line p-4 sm:p-5 [&:not(:last-child)]:border-r"
                style={{ flex: i === 1 ? 4 : 3 }}
              >
                <p className="font-display text-xl text-text">{s.pct}</p>
                <p className="mt-2 text-[14px] font-semibold">{s.title}</p>
                <p className="mt-1 text-[13px] text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[14px] text-muted">{w.payment.discount}</p>

          <h3 className="mt-12 font-semibold text-text">{w.delays.title}</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {w.delays.items.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 py-3 text-[15px]">
                <dt className="text-muted">{d.label}</dt>
                <dd className="text-right text-text">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-20 grid gap-16 lg:grid-cols-2">
        <div>
          <H2>{w.after.title}</H2>
          <p className="mt-6 max-w-xl text-muted">{w.after.text}</p>
        </div>
        <div>
          <H2>{w.tech.title}</H2>
          <p className="mt-6 text-muted">{w.tech.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {w.tech.items.map((t) => (
              <li key={t} className="rounded-lg border border-line px-3.5 py-2 text-[14px] text-text">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
