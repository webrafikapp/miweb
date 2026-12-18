import type { CSSProperties, ReactNode } from 'react'

/**
 * Small drawings of what each kind of site or app looks like, built from plain blocks
 * in the brand blue. Purely decorative: hidden from screen readers.
 */
export type ArtName =
  | 'vitrine'
  | 'ecommerce'
  | 'portfolio'
  | 'blog'
  | 'reservation'
  | 'membre'
  | 'multilingue'
  | 'seo'
  | 'restaurant'
  | 'pharmacie'
  | 'pos'
  | 'gym'
  | 'entreprise'
  | 'mobile'

const BLUE = '#2340e8'
const T1 = '#cfd6fb'
const T2 = '#e3e7fd'
const T3 = '#f0f2fe'

function B({ w, h = 6, c = T1, r = 3, style }: { w: string | number; h?: number; c?: string; r?: number; style?: CSSProperties }) {
  return <i className="block shrink-0" style={{ width: w, height: h, borderRadius: r, background: c, ...style }} />
}

function Win({ bar = true, children, badge }: { bar?: boolean; children: ReactNode; badge?: string }) {
  return (
    <div className="relative h-full overflow-hidden rounded-[10px] border border-[#e3e7fd] bg-white">
      {bar && (
        <div className="flex gap-1 border-b border-[#eef0fd] px-2 py-[6px]">
          <i className="h-[5px] w-[5px] rounded-full bg-[#cfd6fb]" />
          <i className="h-[5px] w-[5px] rounded-full bg-[#cfd6fb]" />
          <i className="h-[5px] w-[5px] rounded-full bg-[#cfd6fb]" />
        </div>
      )}
      {badge && (
        <span className="absolute right-2 top-[3px] rounded-full bg-blue px-[5px] text-[8px] font-bold leading-[12px] text-white">
          {badge}
        </span>
      )}
      {children}
    </div>
  )
}

const pad = 'p-[10px]'

const arts: Record<ArtName, () => ReactNode> = {
  vitrine: () => (
    <Win>
      <div className={`grid gap-[6px] ${pad}`}>
        <B w="60%" h={10} c={BLUE} />
        <B w="85%" />
        <B w="40%" />
        <div className="mt-1 flex gap-[6px]">
          <B w={34} h={14} c={BLUE} r={4} />
          <B w={34} h={14} c={T2} r={4} />
        </div>
      </div>
    </Win>
  ),
  ecommerce: () => (
    <Win badge="2">
      <div className={`grid grid-cols-3 gap-[6px] ${pad}`}>
        {[T2, BLUE, T2].map((c, i) => (
          <div key={i} className="grid gap-1">
            <B w="100%" h={26} c={c} r={5} />
            <B w="70%" h={4} />
            <B w="40%" h={4} c="#8f9cf3" />
          </div>
        ))}
      </div>
    </Win>
  ),
  portfolio: () => (
    <Win>
      <div className={`grid grid-cols-[2fr_1fr] gap-[5px] ${pad}`}>
        <B w="100%" h={49} c={BLUE} r={5} style={{ gridRow: 'span 2' }} />
        <B w="100%" h={22} c={T1} r={5} />
        <B w="100%" h={22} c={T2} r={5} />
      </div>
    </Win>
  ),
  blog: () => (
    <Win>
      <div className={`grid gap-[5px] ${pad}`}>
        <B w="30%" h={5} c={BLUE} />
        <B w="80%" h={8} c="#0b0b0c" />
        <B w="100%" h={4} />
        <B w="95%" h={4} />
        <B w="60%" h={4} />
      </div>
    </Win>
  ),
  reservation: () => (
    <Win bar={false}>
      <div className={`grid grid-cols-7 gap-1 ${pad}`}>
        {Array.from({ length: 21 }, (_, i) => (
          <i key={i} className="h-[11px] rounded-[3px]" style={{ background: i === 11 ? BLUE : i % 7 > 4 ? T3 : T2 }} />
        ))}
      </div>
      <div className="flex justify-center px-[10px]">
        <B w="50%" h={9} c={BLUE} r={4} />
      </div>
    </Win>
  ),
  membre: () => (
    <Win bar={false}>
      <div className="grid justify-items-center gap-[6px] px-[18px] py-3">
        <i className="h-5 w-5 rounded-full bg-[#cfd6fb]" />
        <B w="80%" h={9} c={T3} style={{ border: `1px solid ${T1}` }} />
        <B w="80%" h={9} c={T3} style={{ border: `1px solid ${T1}` }} />
        <B w="80%" h={10} c={BLUE} />
      </div>
    </Win>
  ),
  multilingue: () => (
    <Win bar={false}>
      <div className="flex h-full items-center justify-center gap-[6px] text-[11px] font-semibold">
        {['FR', 'ع', 'EN', 'ES'].map((t, i) => (
          <span
            key={t}
            className="rounded-full px-2 py-[5px]"
            style={i === 0 ? { background: BLUE, color: '#fff' } : { background: T2, color: BLUE }}
          >
            {t}
          </span>
        ))}
      </div>
    </Win>
  ),
  seo: () => (
    <Win bar={false}>
      <div className={`grid gap-[7px] ${pad}`}>
        <div className="flex items-center gap-[6px] rounded-full border border-[#cfd6fb] px-2 py-1">
          <span className="h-[9px] w-[9px] rounded-full border-2 border-blue" />
          <B w="60%" h={4} />
        </div>
        <div className="flex items-center gap-[6px]">
          <span className="rounded-[4px] bg-blue px-1 text-[10px] font-bold leading-[14px] text-white">1</span>
          <B w="70%" h={5} c={BLUE} />
        </div>
        <B w="85%" h={4} />
        <B w="65%" h={4} c={T2} />
      </div>
    </Win>
  ),
  restaurant: () => (
    <Win>
      <div className={`grid grid-cols-[1fr_38%] gap-2 ${pad}`}>
        <div className="grid grid-cols-3 gap-1">
          {[T2, T2, BLUE, T2, T1, T2].map((c, i) => (
            <i key={i} className="h-[16px] rounded-[4px]" style={{ background: c }} />
          ))}
        </div>
        <div className="grid content-start gap-1 rounded-[5px] bg-[#f5f7ff] p-[5px]">
          <B w="80%" h={4} />
          <B w="60%" h={4} />
          <B w="70%" h={4} />
          <B w="100%" h={8} c={BLUE} />
        </div>
      </div>
    </Win>
  ),
  pharmacie: () => (
    <Win>
      <div className={`grid gap-[5px] ${pad}`}>
        {[
          [T1, false],
          [T1, true],
          [T1, false],
        ].map(([c, alert], i) => (
          <div key={i} className="flex items-center gap-[6px]">
            <B w={10} h={10} c={c as string} r={3} />
            <B w="45%" h={4} />
            <span className="ml-auto">
              <B w={24} h={8} r={4} c={alert ? '#f3b4ae' : T2} />
            </span>
          </div>
        ))}
        <div className="flex items-end gap-[3px] pt-1">
          {[10, 14, 9, 18, 13, 20].map((h, i) => (
            <i key={i} className="w-[10px] rounded-[2px]" style={{ height: h, background: i === 5 ? BLUE : T1 }} />
          ))}
        </div>
      </div>
    </Win>
  ),
  pos: () => (
    <Win>
      <div className={`grid grid-cols-[1fr_44%] gap-2 ${pad}`}>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} className="h-[11px] rounded-[3px]" style={{ background: i === 4 ? BLUE : T2 }} />
          ))}
        </div>
        <div className="grid content-start gap-1">
          <div className="flex h-[16px] items-end gap-[2px] rounded-[3px] bg-[#f5f7ff] px-1 pb-[2px]">
            {[1, 2, 1, 3, 1, 2, 2, 1, 3, 1].map((w, i) => (
              <i key={i} className="h-[10px] bg-ink" style={{ width: w }} />
            ))}
          </div>
          <B w="100%" h={4} />
          <B w="70%" h={4} />
          <B w="100%" h={8} c={BLUE} />
        </div>
      </div>
    </Win>
  ),
  gym: () => (
    <Win>
      <div className={`flex items-center gap-3 ${pad}`}>
        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke={BLUE} strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4M14 13.12c0 2.38 0 6.38-1 8.88M17.29 21.02c.12-.6.43-2.3.5-3.02M2 12a10 10 0 0 1 18-6M2 16h.01M21.8 16c.2-2 .131-5.354 0-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2M8.65 22c.21-.66.45-1.32.57-2M9 6.8a6 6 0 0 1 9 5.2v2" />
        </svg>
        <div className="grid flex-1 gap-[5px]">
          <div className="flex items-center gap-[5px]">
            <i className="h-[9px] w-[9px] rounded-full bg-[#25d366]" />
            <B w="60%" h={5} c="#0b0b0c" />
          </div>
          <B w="80%" h={4} />
          <div className="flex gap-1">
            <B w="30%" h={8} c={T2} />
            <B w="30%" h={8} c={BLUE} />
          </div>
        </div>
      </div>
    </Win>
  ),
  entreprise: () => (
    <Win>
      <div className={`grid gap-[5px] ${pad}`}>
        <div className="flex justify-between">
          <B w="35%" h={7} c="#0b0b0c" />
          <B w="18%" h={7} c={BLUE} />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-[6px] border-b border-[#f0f2fe] pb-1">
            <B w="40%" h={4} />
            <B w="20%" h={4} c={T2} />
            <span className="ml-auto">
              <B w={22} h={4} c={i === 0 ? BLUE : T1} />
            </span>
          </div>
        ))}
      </div>
    </Win>
  ),
  mobile: () => (
    <div className="flex h-full items-end justify-center gap-3">
      <div className="h-[86px] w-[48px] overflow-hidden rounded-[10px] border-2 border-ink bg-white p-1">
        <B w="60%" h={4} c={BLUE} />
        <div className="mt-1 grid gap-1">
          <B w="100%" h={16} c={T2} r={4} />
          <B w="100%" h={4} />
          <B w="70%" h={4} />
          <B w="100%" h={9} c={BLUE} r={4} />
        </div>
      </div>
      <div className="mb-1 h-[62px] w-[96px] overflow-hidden rounded-[6px] border border-[#e3e7fd] bg-white p-[6px]">
        <div className="grid grid-cols-3 gap-1">
          <B w="100%" h={14} c={T2} />
          <B w="100%" h={14} c={BLUE} />
          <B w="100%" h={14} c={T2} />
        </div>
        <div className="mt-1 grid gap-1">
          <B w="90%" h={4} />
          <B w="60%" h={4} />
        </div>
      </div>
    </div>
  ),
}

/** The drawing on its soft blue tile. `size` changes the tile height. */
export function MiniArt({ name, compact = false, active = true }: { name: ArtName; compact?: boolean; active?: boolean }) {
  const Art = arts[name]
  return (
    <div
      aria-hidden="true"
      className={`rounded-[12px] ${compact ? 'p-[10px]' : 'p-4'} ${
        active ? 'bg-gradient-to-br from-[#f5f7ff] to-[#e9edfd]' : 'bg-[#f6f7f9]'
      }`}
    >
      <div className={compact ? 'h-[70px]' : 'h-[92px]'}>
        <Art />
      </div>
    </div>
  )
}
