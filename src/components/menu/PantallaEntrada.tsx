'use client'

type Props = {
  onSelectFlow: (flow: "mesa" | "casa") => void
}

export default function PantallaEntrada({ onSelectFlow }: Props) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;800&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .bebas { font-family: 'Bebas Neue', sans-serif; }
        @keyframes fu { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:translateY(0) } }
        .fu1 { animation: fu .5s .05s ease forwards; opacity: 0 }
        .fu2 { animation: fu .5s .15s ease forwards; opacity: 0 }
        .fu3 { animation: fu .5s .28s ease forwards; opacity: 0 }
      `}</style>

      {/* LOGO */}
      <div className="fu1 text-center mb-10">
        <div className="text-5xl mb-3">🍔</div>
        <h1 className="bebas text-6xl text-yellow-400 tracking-wider leading-none">
          SMASH<span className="text-white">BURGER</span>
        </h1>
        <p className="text-zinc-500 text-xs tracking-widest uppercase mt-1">
          Est. 2019 · Guadalajara
        </p>
      </div>

      {/* OPCIONES */}
      <div className="fu2 w-full max-w-sm space-y-3">

        {/* Estoy en el restaurante */}
        <button
          onClick={() => onSelectFlow("mesa")}
          className="w-full bg-zinc-900 hover:bg-zinc-800 border-2 border-yellow-400/50
                     hover:border-yellow-400 rounded-2xl p-5 text-left transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-yellow-400/10 border border-yellow-400/30
                            rounded-xl flex items-center justify-center text-3xl shrink-0
                            group-hover:scale-105 transition-transform">
              📱
            </div>
            <div className="flex-1">
              <p className="text-white font-black text-base">Estoy en el restaurante</p>
              <p className="text-zinc-500 text-xs mt-0.5">
                Escanea el QR de tu mesa · ordena directo
              </p>
            </div>
            <span className="text-yellow-400 text-xl">→</span>
          </div>
        </button>

        {/* Pedir desde casa */}
        <button
          onClick={() => onSelectFlow("casa")}
          className="w-full bg-zinc-900 hover:bg-zinc-800 border-2 border-zinc-700
                     hover:border-zinc-500 rounded-2xl p-5 text-left transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-zinc-800 border border-zinc-700
                            rounded-xl flex items-center justify-center text-3xl shrink-0
                            group-hover:scale-105 transition-transform">
              🏠
            </div>
            <div className="flex-1">
              <p className="text-white font-black text-base">Pedir desde casa</p>
              <p className="text-zinc-500 text-xs mt-0.5">
                Delivery a domicilio o pickup en sucursal
              </p>
            </div>
            <span className="text-zinc-500 text-xl">→</span>
          </div>
        </button>
      </div>

      <p className="fu3 text-zinc-700 text-xs mt-8">smashburger.mx</p>
    </div>
  )
}
