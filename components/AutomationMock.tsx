import { Zap, Clock, ArrowRight, ToggleLeft, Sparkles, Brain, Bot, Gauge } from "lucide-react"

const rules = [
  {
    trigger: "pedido, rastreo, envío",
    action: "Responder con plantilla de seguimiento",
    schedule: "Inmediato",
    active: true,
  },
  {
    trigger: "factura, pago, recibo",
    action: "Enviar factura digital automática",
    schedule: "Inmediato",
    active: true,
  },
  {
    trigger: "queja, reclamación",
    action: "Escalar a supervisor + respuesta automática",
    schedule: "Inmediato",
    active: true,
  },
]

export default function AutomationMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#0a0f1e] via-[#0d1326] to-[#0f1429] text-slate-200">
      <div className="h-1 w-full shrink-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500" />

      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400/30 to-fuchsia-400/20 shadow-lg shadow-violet-500/10">
          <Bot size={13} className="text-violet-300" />
        </div>
        <div className="leading-tight">
          <span className="text-[9px] font-bold text-white">Automatización Inteligente</span>
          <p className="text-[6px] text-slate-500">Flujos impulsados por IA</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500/15 to-emerald-400/10 px-2 py-1 ring-1 ring-emerald-500/25">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/60 animate-pulse" />
          <span className="text-[7px] font-semibold text-emerald-300">Activo</span>
        </div>
      </div>

      <div className="flex items-center gap-3 border-b border-white/5 px-3 py-1.5">
        <div className="flex items-center gap-1.5 text-[6px] text-slate-500">
          <Gauge size={8} className="text-violet-400" />
          <span>3 reglas</span>
        </div>
        <div className="h-2.5 w-px bg-white/10" />
        <div className="flex items-center gap-1.5 text-[6px] text-slate-500">
          <Zap size={8} className="text-amber-400" />
          <span>3 activas</span>
        </div>
        <div className="ml-auto rounded-md bg-white/5 px-1.5 py-0.5 text-[6px] font-medium text-slate-400">
          Tiempo real
        </div>
      </div>

      <div className="flex-1 space-y-1.5 px-3 py-2">
        {rules.map((rule, i) => (
          <div
            key={i}
            className={`relative overflow-hidden rounded-xl border ${
              rule.active
                ? "border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] shadow-lg shadow-black/20"
                : "border-white/[0.04] bg-white/[0.02] opacity-40"
            }`}
          >
            {rule.active && (
              <div className="pointer-events-none absolute -right-6 -top-6 h-12 w-12 rounded-full bg-gradient-to-bl from-violet-500/10 to-transparent blur-xl" />
            )}
            <div className="relative px-2.5 py-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md ${
                      rule.active
                        ? "bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 shadow-sm"
                        : "bg-white/5"
                    }`}>
                      <Zap size={8} className={rule.active ? "text-violet-300" : "text-slate-600"} />
                    </div>
                    <span className="text-[6px] font-bold uppercase tracking-[0.15em] text-slate-500">Condición</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {rule.trigger.split(", ").map((kw, j) => (
                      <span
                        key={j}
                        className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[6px] font-semibold tracking-wide ${
                          rule.active
                            ? "bg-gradient-to-r from-violet-500/15 to-fuchsia-500/10 text-violet-200 ring-1 ring-violet-500/20"
                            : "bg-white/5 text-slate-500"
                        }`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
                <ToggleLeft
                  size={14}
                  className={`shrink-0 mt-0.5 transition-all duration-300 ${
                    rule.active ? "text-violet-400 drop-shadow-sm drop-shadow-violet-500/30" : "text-slate-700"
                  }`}
                />
              </div>

              <div className="mt-1.5 flex items-center gap-1.5 border-t border-white/5 pt-1.5">
                <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/20 to-sky-400/10">
                  <Brain size={7} className="text-cyan-300" />
                </div>
                <span className="truncate text-[7px] font-medium text-slate-300">{rule.action}</span>
                <ArrowRight size={7} className="ml-auto shrink-0 text-slate-600" />
              </div>

              <div className="mt-1 flex items-center gap-1 text-[6px] text-slate-600">
                <Clock size={5} />
                {rule.schedule}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/5 px-3 py-2">
        <button className="relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-dashed border-white/10 px-3 py-2">
          <div className="relative flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10">
              <span className="text-[11px] font-bold text-violet-300">+</span>
            </div>
            <div className="text-left leading-tight">
              <p className="text-[8px] font-semibold text-violet-200">Crear automatización</p>
              <p className="text-[6px] text-violet-400/50">Palabras clave · Horarios · Eventos</p>
            </div>
          </div>
          <span className="rounded-md bg-gradient-to-r from-violet-500/20 to-fuchsia-500/10 px-2 py-0.5 text-[7px] font-semibold text-violet-200 ring-1 ring-violet-500/20">
            Añadir
          </span>
        </button>
      </div>
    </div>
  )
}
