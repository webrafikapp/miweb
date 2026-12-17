import { AnimatePresence, motion } from 'motion/react'
import { useActive, useTicker } from './shared'

const ACCENT = '#38bdf8'
const products = [
  { name: 'Eau 1,5 L', price: 6, stock: 48 },
  { name: 'Pain', price: 2, stock: 60 },
  { name: 'Lait 1 L', price: 8, stock: 24 },
  { name: 'Thé vert', price: 15, stock: 18 },
  { name: 'Sucre 1 kg', price: 12, stock: 30 },
  { name: 'Huile 1 L', price: 22, stock: 16 },
]
// Order in which the fake cashier rings items up, then the sale is closed.
const SCRIPT = [1, 0, 3, 1, 5]

export function PointDeVenteWindow() {
  const { ref, active, reduce } = useActive<HTMLDivElement>()
  const tick = useTicker(active, reduce, 1300)
  const cycle = SCRIPT.length + 2
  const step = reduce ? SCRIPT.length : tick % cycle
  const sales = reduce ? 0 : Math.floor(tick / cycle) % 6
  const lines = SCRIPT.slice(0, Math.min(step, SCRIPT.length))
  const paid = step === SCRIPT.length + 1
  const current = step < SCRIPT.length ? SCRIPT[step] : -1
  const total = lines.reduce((s, i) => s + products[i].price, 0)
  const soldCount = (i: number) => SCRIPT.filter((x) => x === i).length

  return (
    <div ref={ref} className="grid h-full grid-cols-[1.35fr_1fr]">
      <div className="grid grid-cols-2 content-start gap-2 p-3">
        {products.map((p, i) => {
          const sold = lines.filter((x) => x === i).length + sales * soldCount(i)
          return (
            <div
              key={p.name}
              className="rounded-lg border p-2 transition-colors duration-300"
              style={{
                borderColor: current === i ? ACCENT : 'rgba(255,255,255,.06)',
                background: current === i ? ACCENT + '18' : '#131a2e',
              }}
            >
              <p className="truncate text-[10px] font-semibold">{p.name}</p>
              <p className="mt-0.5 text-[10px]" style={{ color: ACCENT }}>
                {p.price} DH
              </p>
              <p className="mt-1 text-[9px] text-[#7d89ad]">Stock : {p.stock - sold}</p>
            </div>
          )
        })}
      </div>
      <div className="flex flex-col border-l border-white/5 bg-[#0d1324] p-3">
        <p className="text-[10px] font-semibold">Ticket n° {1042 + sales}</p>
        <ul className="mt-2 flex-1 space-y-1 overflow-hidden">
          <AnimatePresence initial={false}>
            {lines.map((i, k) => (
              <motion.li
                key={`${sales}-${k}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0 }}
                className="flex justify-between text-[10px]"
              >
                <span className="truncate">{products[i].name}</span>
                <span className="text-[#7d89ad]">{products[i].price} DH</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="border-t border-dashed border-white/10 pt-2">
          <p className="flex justify-between text-[12px] font-bold">
            <span>Total</span>
            <span style={{ color: ACCENT }}>{total} DH</span>
          </p>
          <p
            className="mt-2 rounded-md py-1.5 text-center text-[10px] font-semibold transition-colors duration-300"
            style={paid ? { background: '#22c55e', color: '#052e14' } : { background: ACCENT + '22', color: ACCENT }}
          >
            {paid ? 'Encaissé' : 'Encaisser'}
          </p>
        </div>
      </div>
    </div>
  )
}
