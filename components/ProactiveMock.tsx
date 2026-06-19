import { MessageCircle, Clock, ShoppingCart, Zap, Send, X } from "lucide-react"

export default function ProactiveMock() {
  return (
    <div className="relative h-full overflow-hidden bg-wz-bg">
      {/* Website background */}
      <div className="absolute inset-0">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <div className="wz-gradient h-5 w-5 rounded-full" />
            <span className="text-[11px] font-bold text-slate-400">mitienda.com</span>
          </div>
          <ShoppingCart size={14} className="text-slate-600" />
        </div>

        <div className="mx-3 mt-3 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-4 text-white">
          <p className="text-[12px] font-bold">Envíos gratis hoy 🚚</p>
          <p className="text-[9px] text-white/80">En compras mayores a Q200</p>
        </div>

        <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-wide text-slate-600">Productos</p>

        <div className="grid grid-cols-3 gap-2 px-3">
          {[
            { emoji: "🎧", name: "Audífonos BT", price: "Q249" },
            { emoji: "⌚", name: "Reloj dep.", price: "Q399" },
            { emoji: "👟", name: "Tenis urbanos", price: "Q329" },
          ].map((p) => (
            <div key={p.name} className="rounded-lg border border-slate-800 p-2">
              <div className="mb-1 flex h-10 items-center justify-center rounded-md bg-slate-800/50 text-lg">{p.emoji}</div>
              <p className="truncate text-[8px] font-semibold text-slate-400">{p.name}</p>
              <p className="text-[8px] font-bold text-indigo-400">{p.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WizeHub Widget */}
      <div className="absolute bottom-4 right-4 z-10 flex w-[220px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
        {/* Widget header */}
        <div className="wz-gradient flex items-center gap-2 px-3 py-2 text-white shrink-0">
          <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Zap size={13} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold">WizeFlow Proactivo</p>
            <p className="text-[8px] text-white/80">Mensajes inteligentes</p>
          </div>
        </div>

        {/* Badge de disparador */}
        <div className="flex gap-1 px-2 pt-1.5">
          <span className="flex items-center gap-0.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[6px] font-medium text-emerald-700">
            <Clock size={6} /> 3 min en página
          </span>
          <span className="flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[6px] font-medium text-amber-700">
            <ShoppingCart size={6} /> Carrito abandonado
          </span>
        </div>

        {/* Messages */}
        <div className="space-y-1.5 bg-slate-50 px-2 py-2">
          {/* Time-based proactive message */}
          <div className="rounded-xl border border-emerald-200 bg-white px-2.5 py-2 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1">
                <Clock size={7} className="text-emerald-600" />
                <span className="text-[6px] font-semibold text-emerald-700 uppercase tracking-wide">Tiempo</span>
              </div>
              <span className="text-[5px] text-slate-400">Hace 1 min</span>
            </div>
            <p className="text-[8px] leading-relaxed text-slate-700">👋 ¡Hola! Llevas 3 minutos navegando. ¿Necesitas ayuda para encontrar algo?</p>
            <p className="text-[6px] text-slate-500 mt-0.5">Nuestros agentes están disponibles en este momento.</p>
            <div className="mt-1.5 flex gap-1">
              <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[6px] font-medium text-white cursor-default">Sí, ayuda</span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[6px] text-slate-500 cursor-default">No, gracias</span>
            </div>
          </div>

          {/* Cart abandonment proactive message */}
          <div className="rounded-xl border border-amber-200 bg-white px-2.5 py-2 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1">
                <ShoppingCart size={7} className="text-amber-600" />
                <span className="text-[6px] font-semibold text-amber-700 uppercase tracking-wide">Carrito</span>
              </div>
              <span className="text-[5px] text-slate-400">Hace 5 min</span>
            </div>
            <p className="text-[8px] leading-relaxed text-slate-700">🎁 ¡No te vayas! Notamos que dejaste productos en tu carrito.</p>
            <p className="text-[6px] text-slate-500 mt-0.5">Completa tu compra ahora y obtén un 10% de descuento exclusivo.</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="rounded-md bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-0.5 text-[6px] font-bold text-white shadow-sm">BIENVENIDO10</span>
              <span className="text-[6px] font-medium text-indigo-600 cursor-default">Copiar</span>
            </div>
            <p className="text-[5px] text-slate-400 mt-1">Válido por 24 horas · Envío gratis incluido</p>
          </div>
        </div>

        {/* Input bar */}
        <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-1.5">
          <span className="flex-1 text-[8px] text-slate-400">Escribe un mensaje...</span>
          <Send size={10} className="text-indigo-500" />
        </div>
      </div>
    </div>
  )
}
