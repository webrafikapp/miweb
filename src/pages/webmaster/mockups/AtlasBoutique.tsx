// Fictional online shop mockup.
const products = [
  ['Tapis berbère', '1 450', '#b45309', '#7c2d12'],
  ['Poterie de Fès', '280', '#0e7490', '#164e63'],
  ['Panier tressé', '190', '#a16207', '#713f12'],
  ['Huile d’argan', '160', '#ca8a04', '#854d0e'],
  ['Lanterne en cuivre', '420', '#9a3412', '#431407'],
  ['Babouches', '240', '#be123c', '#881337'],
]

export function AtlasBoutique() {
  return (
    <div className="bg-white text-[#111]">
      <div className="flex items-center justify-between border-b border-[#eee] px-5 py-3">
        <span className="text-[15px] font-extrabold tracking-tight">Atlas Boutique</span>
        <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f3f4f6] text-[12px]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" aria-hidden="true">
            <path d="M5 7h14l-1.5 12h-11z M9 7a3 3 0 0 1 6 0" />
          </svg>
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0e7490] text-[9px] font-bold text-white">
            2
          </span>
        </span>
      </div>
      <div className="bg-[#f6f1ea] px-5 py-6">
        <p className="text-[20px] font-extrabold leading-tight">Artisanat du Rif, livré partout au Maroc.</p>
        <p className="mt-2 text-[11px] text-[#666]">Paiement à la livraison ou par carte.</p>
        <span className="mt-4 inline-block rounded-full bg-[#111] px-4 py-2 text-[11px] font-semibold text-white">
          Voir la collection
        </span>
      </div>
      <div className="flex gap-2 overflow-hidden px-5 py-4 text-[11px]">
        {['Tout', 'Maison', 'Cuisine', 'Beauté', 'Mode'].map((c, i) => (
          <span key={c} className={`rounded-full px-3 py-1.5 ${i === 0 ? 'bg-[#111] text-white' : 'bg-[#f3f4f6]'}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 px-5">
        {products.map(([n, p, a, b]) => (
          <div key={n}>
            <div
              className="aspect-[4/5] rounded-lg"
              style={{
                background: `repeating-linear-gradient(135deg, ${a} 0 10px, ${b} 10px 20px)`,
                opacity: 0.9,
              }}
            />
            <p className="mt-2 text-[12px] font-semibold">{n}</p>
            <p className="text-[11px] text-[#666]">{p} MAD</p>
          </div>
        ))}
      </div>
      <div className="mx-5 my-5 flex items-center justify-between rounded-xl bg-[#ecfeff] px-4 py-3 text-[11px] text-[#0e7490]">
        <span>Livraison offerte dès 500 MAD</span>
        <span className="font-bold">Commander</span>
      </div>
      <div className="bg-[#111] px-5 py-6 text-[11px] text-[#aaa]">Atlas Boutique · Al Hoceima</div>
    </div>
  )
}
