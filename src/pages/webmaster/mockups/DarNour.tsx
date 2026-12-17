// Fictional restaurant website mockup.
const serif = { fontFamily: 'Georgia, "Times New Roman", serif' }

export function DarNour() {
  return (
    <div className="bg-[#fbf6ef] text-[#2b1a10]">
      <div className="flex items-center justify-between px-5 py-3 text-[11px]">
        <span style={serif} className="text-[17px] font-bold">
          Dar Nour
        </span>
        <span className="flex gap-3 opacity-70">
          <span>Menu</span>
          <span>Réserver</span>
          <span>Accès</span>
        </span>
      </div>
      <div className="relative mx-3 h-[190px] overflow-hidden rounded-xl bg-[linear-gradient(160deg,#7a2e12_0%,#c8682a_45%,#f2c36b_80%,#f7dca0_100%)]">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent,#1d4f6e_60%,#163d55)]" />
        <div className="absolute bottom-14 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-[#ffe3a3] opacity-80 blur-[2px]" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p style={serif} className="text-[22px] font-bold leading-tight">
            Cuisine du Rif, face à la mer
          </p>
          <p className="mt-1 text-[11px] opacity-90">Poisson du jour, tajines, terrasse sur la baie</p>
        </div>
      </div>
      <div className="px-5 pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3.5 py-2 text-[11px] font-semibold text-white">
          Réserver une table sur WhatsApp
        </span>
      </div>
      <div className="px-5 pb-2 pt-6">
        <p style={serif} className="text-[16px] font-bold">
          La carte
        </p>
        {[
          ['Poisson grillé du port', '120 MAD'],
          ['Tajine de poulet aux citrons', '85 MAD'],
          ['Pastilla aux fruits de mer', '110 MAD'],
          ['Salade marocaine', '35 MAD'],
          ['Thé à la menthe', '15 MAD'],
        ].map(([n, p]) => (
          <div key={n} className="flex items-baseline gap-2 border-b border-dashed border-[#e3d3c2] py-2.5 text-[12px]">
            <span>{n}</span>
            <span className="flex-1" />
            <span className="font-semibold text-[#a0522d]">{p}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 px-5 py-5">
        {['#d9a066', '#b5643a', '#e8c48f'].map((c) => (
          <div key={c} className="aspect-square rounded-lg" style={{ background: `linear-gradient(140deg, ${c}, #7a3b1d)` }} />
        ))}
      </div>
      <div className="mx-5 rounded-xl bg-[#f1e6d8] p-4 text-[12px]">
        <p className="font-semibold">Horaires</p>
        <p className="mt-1 opacity-80">Tous les jours, 12 h – 23 h</p>
        <div className="mt-3 h-24 rounded-lg bg-[repeating-linear-gradient(45deg,#e6d7c5_0_8px,#efe3d4_8px_16px)]">
          <div className="relative left-[55%] top-8 h-3 w-3 rounded-full bg-[#c0392b] ring-4 ring-[#c0392b]/25" />
        </div>
        <p className="mt-2 opacity-70">Quemado, Al Hoceima</p>
      </div>
      <div className="mt-5 bg-[#2b1a10] px-5 py-6 text-[11px] text-[#e8d6c3]">
        <p style={serif} className="text-[15px] font-bold text-white">
          Dar Nour
        </p>
        <p className="mt-1 opacity-70">Restaurant · Al Hoceima</p>
      </div>
    </div>
  )
}
