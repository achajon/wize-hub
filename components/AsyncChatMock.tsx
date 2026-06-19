import { MessageCircle, Clock, Bell, CheckCheck, ShoppingCart, Send, X } from "lucide-react"

const initialMessages = [
  { role: "visitor", text: "Hola, ¿el audífono BT-200 es compatible con iPhone 15?", time: "2:34 PM" },
  { role: "agent", text: "Sí, es 100% compatible con iPhone 15 y Bluetooth 5.0+", time: "2:35 PM" },
]

const newMessages = [
  { role: "agent", text: "Buenos días! Sí tenemos negro en stock. ¿Te ayudo con la compra?", time: "9:12 AM" },
]

export default function AsyncChatMock() {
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
            <p className="truncate text-[11px] font-semibold">Soporte WizeHub</p>
            <p className="text-[8px] text-white/80">Normalmente responde en minutos</p>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-1 bg-slate-50 px-2 py-1.5">
          {/* Day label */}
          <div className="text-center">
            <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[7px] text-slate-500">Hoy · 2:34 PM</span>
          </div>

          {initialMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "visitor" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[9px] ${
                msg.role === "visitor"
                  ? "rounded-tr-sm bg-indigo-600 text-white"
                  : "rounded-tl-sm bg-white text-slate-700 shadow-sm"
              }`}>
                {msg.text}
                <p className={`mt-0.5 text-right text-[7px] ${msg.role === "visitor" ? "text-white/60" : "text-slate-400"}`}>{msg.time}</p>
              </div>
            </div>
          ))}

          {/* Time gap */}
          <div className="flex items-center justify-center gap-1 py-0.5">
            <div className="h-px flex-1 bg-slate-200" />
            <div className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5">
              <Clock size={7} className="text-amber-600" />
              <span className="text-[7px] font-medium text-amber-700">18h después</span>
            </div>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Day label - resumed */}
          <div className="text-center">
            <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[7px] text-slate-500">Al día siguiente · 9:12 AM</span>
          </div>

          {newMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "visitor" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[9px] ${
                msg.role === "visitor"
                  ? "rounded-tr-sm bg-indigo-600 text-white"
                  : "rounded-tl-sm bg-white text-slate-700 shadow-sm"
              }`}>
                {msg.text}
                <p className={`mt-0.5 text-right text-[7px] ${msg.role === "visitor" ? "text-white/60" : "text-slate-400"}`}>{msg.time}</p>
              </div>
            </div>
          ))}

          {/* Context preserved note */}
          <div className="flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1.5">
            <CheckCheck size={8} className="text-emerald-500" />
            <span className="text-[7px] text-emerald-700">Contexto preservado — el agente retomó donde se quedó</span>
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
