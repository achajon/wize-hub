import { Bot, Brain, Database, GitBranch, MessageCircle, CheckCircle2, Star } from "lucide-react"

const trainingSources = [
  { name: "Historial WhatsApp", count: "2,340 msgs", status: "Entrenado" },
  { name: "Live Chat", count: "890 msgs", status: "Entrenado" },
  { name: "Email", count: "450 msgs", status: "Entrenado" },
  { name: "Base de conocimiento", count: "12 artículos", status: "Vinculado" },
]

const botFlows = [
  { name: "Bienvenida y calificación", active: true },
  { name: "Rastreo de pedidos", active: true },
  { name: "FAQ productos", active: true },
  { name: "Escalamiento a humano", active: true },
]

export default function WizeflowMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <Bot size={13} className="text-indigo-400" />
        <p className="wz-text-gradient text-[11px] font-bold">WizeFlow — Bot</p>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">Activo</span>
      </div>

      {/* Bot info */}
      <div className="border-b border-slate-800 px-3 py-2">
        <p className="text-[10px] font-semibold text-slate-100">Asistente de Ventas · Tienda Online</p>
        <p className="text-[7px] text-slate-500">Especialistas IA: Ana G. y Carlos R.</p>
      </div>

      {/* Training data */}
      <div className="px-3 pt-2 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200">
          <Database size={10} className="text-cyan-400" />
          Datos de entrenamiento
        </p>
      </div>
      <div className="space-y-1 px-3">
        {trainingSources.map((s) => (
          <div key={s.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1.5">
            <div className="min-w-0 flex-1">
              <p className="text-[8px] font-medium text-slate-300">{s.name}</p>
              <p className="text-[7px] text-slate-500">{s.count}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">
              <CheckCircle2 size={7} />{s.status}
            </span>
          </div>
        ))}
      </div>

      {/* Flows */}
      <div className="px-3 pt-2 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200">
          <GitBranch size={10} className="text-indigo-400" />
          Flujos activos
        </p>
      </div>
      <div className="flex-1 space-y-1 px-3 pb-2">
        {botFlows.map((f) => (
          <div key={f.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1.5">
            <div className={`h-1.5 w-1.5 rounded-full ${f.active ? "bg-emerald-400" : "bg-slate-600"}`} />
            <span className="text-[8px] text-slate-300">{f.name}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-3 py-1.5 text-center text-[7px] text-slate-500">
        Diseñado por especialistas IA · Entrenado con datos reales
      </div>
    </div>
  )
}
