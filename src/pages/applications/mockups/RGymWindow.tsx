import { motion } from 'motion/react'
import { Count, SideNav, useActive, useTicker } from './shared'

const ACCENT = '#a3e635'
const people = ['Youssef A.', 'Salma B.', 'Karim E.', 'Nadia O.', 'Amine T.', 'Imane K.', 'Bilal R.', 'Hajar M.']

export function RGymWindow() {
  const { ref, active, reduce } = useActive<HTMLDivElement>()
  const tick = useTicker(active, reduce, 1700)
  const feed = Array.from({ length: 4 }, (_, i) => {
    const n = tick - i
    const idx = ((n % people.length) + people.length) % people.length
    const min = 40 + ((n * 3) % 19)
    return { key: n, name: people[idx], time: `18:${String(min).padStart(2, '0')}`, expired: idx === 5 }
  })
  return (
    <div ref={ref} className="flex h-full">
      <SideNav items={['Tableau de bord', 'Membres', 'Pointage', 'Paiements', 'Programmes']} accent={ACCENT} />
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Membres actifs', 312],
            ['Entrées aujourd’hui', 87 + Math.min(tick, 30)],
            ['Expirent cette semaine', 14],
          ].map(([l, v], i) => (
            <div key={l as string} className="rounded-lg bg-[#131a2e] p-2">
              <p className="truncate text-[9px] text-[#7d89ad]">{l}</p>
              <p className="mt-1 text-[18px] font-bold" style={{ color: i === 2 ? '#fb923c' : ACCENT }}>
                {i === 1 ? v : <Count to={v as number} active={active} />}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-[#131a2e] p-2.5">
          <p className="text-[10px] font-semibold">Fréquentation de la semaine</p>
          <div className="mt-2 flex h-[70px] items-end gap-1.5">
            {[0.45, 0.6, 0.5, 0.8, 0.7, 0.95, 0.35].map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 origin-bottom rounded-sm"
                style={{ height: `${h * 100}%`, background: i === 5 ? ACCENT : '#3f4a6b' }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: active ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
              />
            ))}
          </div>
        </div>
        <div className="min-h-0 flex-1 rounded-lg bg-[#131a2e] p-2.5">
          <p className="flex items-center justify-between text-[10px] font-semibold">
            Pointage ZKTeco
            <span className="flex items-center gap-1 text-[9px] font-normal text-[#7d89ad]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: ACCENT }} /> 2 terminaux
            </span>
          </p>
          <ul className="mt-1.5 space-y-1">
            {feed.map((f, i) => (
              <motion.li
                key={f.key}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1 - i * 0.18, x: 0 }}
                className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1 text-[10px]"
              >
                <span className="flex items-center gap-1.5">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" aria-hidden="true">
                    <path d="M12 11v3M8 9a4 4 0 0 1 8 0v4M5 10a7 7 0 0 1 14 0v3M9 16a6 6 0 0 0 1 4M15 14a6 6 0 0 1-1 6" />
                  </svg>
                  {f.name}
                </span>
                <span style={{ color: f.expired ? '#fb923c' : '#7d89ad' }}>{f.expired ? 'Abonnement expiré' : f.time}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
