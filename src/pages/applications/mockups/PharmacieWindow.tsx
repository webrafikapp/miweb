import { motion } from 'motion/react'
import { Count, SideNav, useActive } from './shared'

const ACCENT = '#34d399'
const alerts = [
  ['Paracétamol 1 g', '4 boîtes', '#f87171'],
  ['Amoxicilline 500', '6 boîtes', '#f87171'],
  ['Vitamine C', 'Péremption 12/01', '#fbbf24'],
  ['Sérum physiologique', '9 boîtes', '#fbbf24'],
]

export function PharmacieWindow() {
  const { ref, active, reduce } = useActive<HTMLDivElement>()
  return (
    <div ref={ref} className="flex h-full">
      <SideNav items={['Tableau de bord', 'Stock', 'Ventes', 'Fournisseurs', 'Rapports']} accent={ACCENT} />
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Ventes du jour', 8420, ' DH'],
            ['Produits', 1284, ''],
            ['Ruptures', 7, ''],
          ].map(([l, v, s], i) => (
            <div key={l as string} className="rounded-lg bg-[#131a2e] p-2">
              <p className="truncate text-[9px] text-[#7d89ad]">{l}</p>
              <p className="mt-1 truncate text-[15px] font-bold" style={{ color: i === 2 ? '#f87171' : ACCENT }}>
                <Count to={v as number} active={active} suffix={s as string} />
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-[#131a2e] p-2.5">
          <p className="text-[10px] font-semibold">Ventes de la semaine</p>
          <svg viewBox="0 0 200 60" className="mt-1 h-[70px] w-full" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="ph-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={ACCENT} stopOpacity=".35" />
                <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0 48 L33 40 L66 44 L100 26 L133 30 L166 14 L200 20 L200 60 L0 60 Z"
              fill="url(#ph-fill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: active ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            />
            <motion.path
              d="M0 48 L33 40 L66 44 L100 26 L133 30 L166 14 L200 20"
              fill="none"
              stroke={ACCENT}
              strokeWidth="2"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        <div className="min-h-0 flex-1 rounded-lg bg-[#131a2e] p-2.5">
          <p className="text-[10px] font-semibold">Alertes stock</p>
          <ul className="mt-1.5 space-y-1">
            {alerts.map(([n, d, c], i) => (
              <motion.li
                key={n}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={active ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1 text-[10px]"
              >
                <span>{n}</span>
                <span className="rounded-full px-1.5 py-0.5 text-[9px]" style={{ background: c + '22', color: c }}>
                  {d}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
