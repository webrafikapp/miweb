// Fictional riad / hotel website mockup.
const serif = { fontFamily: 'Georgia, "Times New Roman", serif' }

export function RiadTamsamane() {
  return (
    <div className="bg-[#f7f4ef] text-[#0c2a3a]">
      <div className="relative h-[250px] overflow-hidden bg-[linear-gradient(180deg,#0c4a6e_0%,#1f7fa8_55%,#7cc7e0_100%)]">
        <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,#0b5d84,#063b56)]" />
        <div className="absolute bottom-16 right-0 h-24 w-2/3 rounded-tl-[60px] bg-[#c9a77c]" />
        <div className="absolute bottom-16 right-8 h-10 w-6 rounded-t-full bg-[#0c2a3a]/70" />
        <div className="absolute bottom-16 right-20 h-10 w-6 rounded-t-full bg-[#0c2a3a]/70" />
        <div className="absolute inset-x-0 top-3 flex justify-between px-5 text-[11px] text-white">
          <span style={serif} className="text-[15px]">
            Riad Tamsamane
          </span>
          <span className="opacity-80">FR · عربي · EN</span>
        </div>
        <p style={serif} className="absolute left-5 top-16 max-w-[70%] text-[22px] leading-tight text-white">
          Chambres avec vue sur la Méditerranée
        </p>
      </div>
      <div className="mx-4 -mt-6 grid grid-cols-[1fr_1fr_auto] items-center gap-2 rounded-2xl bg-white p-3 text-[10px] shadow-lg">
        <div>
          <p className="opacity-60">Arrivée</p>
          <p className="font-semibold">12 juil.</p>
        </div>
        <div>
          <p className="opacity-60">Départ</p>
          <p className="font-semibold">15 juil.</p>
        </div>
        <span className="rounded-full bg-[#0c4a6e] px-3 py-2 font-semibold text-white">Réserver</span>
      </div>
      <div className="px-5 pt-7">
        <p style={serif} className="text-[17px]">
          Nos chambres
        </p>
        {[
          ['Chambre Mer', '2 personnes · terrasse', '950'],
          ['Suite Bades', '4 personnes · salon', '1 600'],
          ['Chambre Patio', '2 personnes · patio', '700'],
        ].map(([n, d, p], i) => (
          <div key={n} className="mt-3 flex gap-3 rounded-xl bg-white p-2.5">
            <div
              className="h-16 w-20 shrink-0 rounded-lg"
              style={{ background: ['linear-gradient(135deg,#7cc7e0,#0c4a6e)', 'linear-gradient(135deg,#e9d5b5,#a47c4b)', 'linear-gradient(135deg,#bfe3d0,#2f6f57)'][i] }}
            />
            <div className="text-[11px]">
              <p className="font-semibold">{n}</p>
              <p className="opacity-60">{d}</p>
              <p className="mt-1 font-semibold text-[#0c4a6e]">{p} MAD / nuit</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-5 mt-6 rounded-xl bg-[#0c2a3a] p-4 text-[11px] text-white">
        <p style={serif} className="text-[14px]">
          Petit-déjeuner sur la terrasse inclus
        </p>
        <p className="mt-2 opacity-60">Transfert depuis l’aéroport sur demande</p>
      </div>
      <div className="px-5 py-6 text-[11px] opacity-70">Riad Tamsamane · Al Hoceima</div>
    </div>
  )
}
