import { Bot, User, ArrowRight, CheckCircle2, Eye } from "lucide-react"

const messages = [
  { role: "user", text: "Hola, necesito cancelar mi pedido #9842, ya intenté pero no puedo en la web" },
  { role: "bot", text: "Lamento el inconveniente. Veo tu pedido #9842 — está en preparación. ¿El motivo es por cambio de opinión o hay algún problema con el producto?" },
  { role: "user", text: "Es que el producto llegó con un defecto, quiero que lo recojan y me reembolsen" },
  { role: "bot", text: "Entiendo. Esto requiere revisión de un agente. Te conecto con Karen en segundos." },
]

const agents = [
  { name: "Karen L.", role: "Soporte", avatar: "KL" },
]

export default function EscalamientoMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <Bot size={13} className="text-indigo-400" />
        <p className="wz-text-gradient text-[11px] font-bold">Chat WizeFlow</p>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">Bot + Humano</span>
      </div>

      {/* Chat messages */}
      <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-2">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] rounded-xl px-2.5 py-1.5 ${
              msg.role === "user"
                ? "bg-indigo-600/20 text-slate-200"
                : "bg-slate-800 text-slate-300"
            }`}>
              <p className="flex items-center gap-1 text-[7px] font-medium text-slate-500 mb-0.5">
                {msg.role === "user" ? (
                  <><User size={7} /> Cliente</>
                ) : (
                  <><Bot size={7} className="text-indigo-400" /> WizeFlow</>
                )}
              </p>
              <p className="text-[8px] leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}

        {/* Escalation detected indicator */}
        <div className="flex justify-center py-1">
          <div className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1">
            <ArrowRight size={8} className="text-amber-400" />
            <span className="text-[7px] font-medium text-amber-400">Escalamiento detectado automáticamente</span>
          </div>
        </div>

        {/* Agent handoff */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2">
          <div className="flex items-center gap-1.5">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-[6px] font-bold text-white">
              KL
            </div>
            <div>
              <p className="text-[8px] font-semibold text-slate-200">Karen L. · Soporte</p>
              <p className="flex items-center gap-1 text-[7px] text-emerald-400">
                <CheckCircle2 size={7} />
                Agente conectado — toda la conversación cargada
              </p>
            </div>
          </div>
        </div>

        {/* Agent message */}
        <div className="flex justify-start">
          <div className="max-w-[85%] rounded-xl bg-indigo-600/15 px-2.5 py-1.5">
            <p className="flex items-center gap-1 text-[7px] font-medium text-indigo-400 mb-0.5">
              <User size={7} /> Karen L. (Soporte)
            </p>
            <p className="text-[8px] leading-relaxed text-slate-200">
              ¡Hola! Ya veo todo el historial con WizeFlow. Voy a procesar tu reembolso y coordinar la recolección. Dame un momento.
            </p>
          </div>
        </div>
      </div>

      {/* Context footer */}
      <div className="border-t border-slate-800 px-3 py-1.5">
        <div className="flex items-center gap-1 text-[7px] text-slate-500">
          <Eye size={7} className="text-cyan-400" />
          Contexto visible para el agente: nombre, pedido #9842, motivo, historial completo del chat
        </div>
      </div>
    </div>
  )
}
