import { Bot, Brain, Star, ArrowUpRight, TrendingUp, MessageCircle } from "lucide-react"

const interactions = [
  { query: "¿Dónde está mi pedido?", context: "Cliente VIP · 12 compras", action: "Respuesta automática + tracking", score: 98 },
  { query: "Quiero cancelar mi orden", context: "Cliente nuevo · 1ra compra", action: "Escalado a agente ventas", score: 94 },
  { query: "¿Tienen envío gratis?", context: "Lead calificado · carrito Q540", action: "Respuesta + descuento 10%", score: 96 },
  { query: "Mi producto llegó dañado", context: "Cliente recurrente · Q4,200 gastado", action: "Escalado a soporte VIP", score: 97 },
]

const metrics = [
  { label: "Precisión", value: "96%", change: "+2.3%" },
  { label: "Escalamientos", value: "12%", change: "-4.1%" },
  { label: "CSAT Bot", value: "4.7", change: "+0.3" },
]

export default function WizeflowAIMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <Brain size={13} className="text-indigo-400" />
        <p className="wz-text-gradient text-[11px] font-bold">Aprendizaje del Bot</p>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">Aprendiendo</span>
      </div>

      {/* Metrics */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        {metrics.map((m) => (
          <div key={m.label} className="flex-1 rounded-lg border border-slate-800 p-1.5 text-center">
            <p className="text-[10px] font-extrabold text-indigo-300">{m.value}</p>
            <p className="text-[6px] text-slate-500">{m.label}</p>
            <p className="text-[6px] text-emerald-400">{m.change}</p>
          </div>
        ))}
      </div>

      {/* Understanding section */}
      <div className="px-3 pt-2 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200">
          <TrendingUp size={10} className="text-emerald-400" />
          Contexto entendido por el bot
        </p>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto px-3 pb-2">
        {interactions.map((item, i) => (
          <div key={i} className="rounded-lg border border-slate-800 p-2">
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[8px] font-medium text-slate-300">
                  <MessageCircle size={7} className="shrink-0 text-indigo-400" />
                  {item.query}
                </p>
                <div className="mt-0.5 flex items-center gap-1">
                  <Star size={7} className="shrink-0 text-amber-400" />
                  <span className="text-[7px] text-slate-500">{item.context}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1">
                  <ArrowUpRight size={7} className="shrink-0 text-cyan-400" />
                  <span className="text-[7px] text-slate-400">{item.action}</span>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-indigo-500/15 px-1 py-0.5 text-[7px] font-medium text-indigo-300">{item.score}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Learning footer */}
      <div className="border-t border-slate-800 px-3 py-1.5 text-center text-[7px] text-slate-500">
        Aprende de 340 interacciones · mejora continua
      </div>
    </div>
  )
}
