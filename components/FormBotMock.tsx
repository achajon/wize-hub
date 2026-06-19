import { Bot, MessageCircle, CheckCircle2, ArrowRight, Send, Sparkles, ShoppingCart } from "lucide-react"

export default function FormBotMock() {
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
            <MessageCircle size={13} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold">WizeFlow + Live Chat</p>
            <p className="text-[8px] text-white/80">Bot + Humano</p>
          </div>
        </div>

        {/* Pre-chat form - completed */}
        <div className="mx-2 mt-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1.5">
          <div className="flex items-center gap-1 mb-1">
            <CheckCircle2 size={7} className="text-emerald-600" />
            <span className="text-[6px] font-semibold text-emerald-700">Formulario previo completado</span>
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1">
              <span className="text-[5px] font-medium text-slate-500 uppercase w-8">Nombre</span>
              <span className="text-[6px] text-slate-700">Ana López</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[5px] font-medium text-slate-500 uppercase w-8">Email</span>
              <span className="text-[6px] text-slate-700">ana@correo.com</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[5px] font-medium text-slate-500 uppercase w-8">Motivo</span>
              <span className="text-[6px] text-slate-700">Compra de producto</span>
            </div>
          </div>
        </div>

        {/* Bot chat */}
        <div className="space-y-1 bg-slate-50 px-2 py-1.5">
          {/* Bot message */}
          <div className="flex items-start gap-1">
            <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-[5px] font-bold text-white mt-0.5">
              <Bot size={6} />
            </div>
            <div className="rounded-lg rounded-tl-sm bg-white px-2 py-1 text-[7px] text-slate-700 shadow-sm max-w-[85%]">
              ¡Hola Ana! Veo que te interesa comprar. ¿Buscas algo en específico?
            </div>
          </div>

          {/* User reply */}
          <div className="flex items-start justify-end gap-1">
            <div className="rounded-lg rounded-tr-sm bg-indigo-600 px-2 py-1 text-[7px] text-white max-w-[85%]">
              Sí, ¿tienen el audífono BT-200 en color negro?
            </div>
            <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[5px] font-bold text-indigo-600 mt-0.5">A</div>
          </div>

          {/* Bot reply */}
          <div className="flex items-start gap-1">
            <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-[5px] font-bold text-white mt-0.5">
              <Bot size={6} />
            </div>
            <div className="rounded-lg rounded-tl-sm bg-white px-2 py-1 text-[7px] text-slate-700 shadow-sm max-w-[85%]">
              ¡Sí! Tenemos negro en stock. Te paso los detalles 😊
            </div>
          </div>

          {/* Lead qualification */}
          <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1.5">
            <div className="flex items-center gap-1 mb-0.5">
              <Sparkles size={6} className="text-indigo-600" />
              <span className="text-[6px] font-semibold text-indigo-700">Lead calificado al 80%</span>
            </div>
            <p className="text-[5px] text-slate-600">Interés: Audífonos BT-200 · Presupuesto: Q200-Q400</p>
          </div>

          {/* Escalation */}
          <div className="flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5">
            <ArrowRight size={6} className="text-amber-600 shrink-0" />
            <span className="text-[6px] text-amber-800 flex-1">¿Hablar con un agente?</span>
            <span className="rounded border border-amber-300 px-1 py-0.5 text-[6px] font-medium text-amber-700">Sí</span>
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
