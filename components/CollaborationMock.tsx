import { Lock, AtSign, ArrowRight, UserPlus } from "lucide-react"

const messages = [
  { text: "¿Pueden revisar el caso de Laura Méndez?", from: "agente" },
  { text: "Dice que el pedido nunca llegó", from: "agente" },
]

const notes = [
  { text: "@Carlos revisa el historial de pago", author: "Ana G." },
  { text: "Ya lo vi, parece duplicado. Lo escalo.", author: "Carlos R." },
]

export default function CollaborationMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
        <p className="text-[11px] font-semibold text-slate-100">Laura Méndez</p>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-medium text-emerald-400">En línea</span>
      </div>

      <div className="flex-1 space-y-2 bg-wz-bg2 px-3 py-2.5">
        {messages.map((m, i) => (
          <div key={i} className="max-w-[85%] rounded-lg rounded-tl-sm bg-slate-800 px-2 py-1.5 text-[10px] leading-snug text-slate-200 shadow-sm">
            {m.text}
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 px-3 py-1.5">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-[#06B6D4]">
          <Lock size={10} />
          Notas privadas
        </p>
        {notes.map((n, i) => (
          <div key={i} className="mt-1 rounded-lg border border-[#06B6D4]/30 bg-[#06B6D4]/10 p-2">
            <p className="flex items-center justify-between text-[8px] font-medium text-[#06B6D4]">
              {n.author}
              <span className="flex items-center gap-1 text-slate-500">ahora <ArrowRight size={8} /></span>
            </p>
            <p className="mt-0.5 text-[9px] leading-snug text-slate-300">{n.text}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-slate-800 px-2.5 py-2">
        <div className="flex-1 rounded-full bg-slate-800 px-2.5 py-1 text-[9px] text-slate-500">
          Nota privada...
        </div>
        <AtSign size={13} className="text-slate-500" />
        <UserPlus size={13} className="text-slate-500" />
      </div>
    </div>
  )
}
