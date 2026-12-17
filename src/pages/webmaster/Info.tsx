import { SectionRow } from '../../components/ui/Section'
import { fr } from '../../content/fr'

export function Info() {
  const w = fr.webmaster
  return (
    <>
      <SectionRow label={w.included.title}>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {w.included.items.map((i) => (
            <li key={i} className="border-b border-line py-4 text-[17px]">
              {i}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-[15px] text-muted">{w.included.other}</p>
      </SectionRow>

      <SectionRow label={w.payment.title}>
        <div className="grid gap-8 sm:grid-cols-3">
          {w.payment.steps.map((s) => (
            <div key={s.title}>
              <p className="font-display text-[52px] font-extrabold leading-none text-blue">{s.pct}</p>
              <p className="mt-3 font-semibold">{s.title}</p>
              <p className="mt-1 text-[15px] text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[16px]">{w.payment.discount}</p>
      </SectionRow>

      <SectionRow label={w.delays.title}>
        <dl className="max-w-2xl divide-y divide-line border-y border-line">
          {w.delays.items.map((d) => (
            <div key={d.label} className="flex justify-between gap-4 py-4 text-[17px]">
              <dt className="text-muted">{d.label}</dt>
              <dd className="text-right font-semibold">{d.value}</dd>
            </div>
          ))}
        </dl>
      </SectionRow>

      <SectionRow label={w.after.title}>
        <p className="max-w-2xl text-[18px] leading-relaxed">{w.after.text}</p>
      </SectionRow>

      <SectionRow label={w.tech.title}>
        <p className="text-[16px] text-muted">{w.tech.text}</p>
        <p className="mt-5 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold leading-snug">
          {w.tech.items.join(', ')}.
        </p>
      </SectionRow>
    </>
  )
}
