import { MessageCircle, Bell, Search, ChevronRight } from "lucide-react"

const chats = [
  { name: "Laura Méndez", preview: "¿Ya enviaron mi pedido?", time: "2m", unread: 2 },
  { name: "Carlos Ruiz", preview: "Gracias por la ayuda", time: "8m", unread: 0 },
  { name: "Ana Morales", preview: "¿Tienen envíos a Xela?", time: "15m", unread: 1 },
]

export default function MobileAppMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="flex items-center justify-between px-4 pt-2 pb-1">
        <p className="text-[13px] font-bold text-white">WizeHub</p>
        <div className="flex items-center gap-2">
          <Bell size={14} className="text-slate-400" />
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[8px] font-bold text-white">A</div>
        </div>
      </div>

      <div className="px-3 pb-1">
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1.5">
          <Search size={11} className="text-slate-500" />
          <span className="text-[9px] text-slate-500">Buscar conversaciones...</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3">
        {chats.map((c) => (
          <div key={c.name} className="flex items-center gap-2 border-b border-slate-800/70 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300">
              {c.name.split(" ").map(s => s[0]).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="truncate text-[10px] font-semibold text-slate-100">{c.name}</p>
                <span className="shrink-0 text-[8px] text-slate-500">{c.time}</span>
              </div>
              <p className="truncate text-[9px] text-slate-400">{c.preview}</p>
            </div>
            {c.unread > 0 && (
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-[7px] font-bold text-white">{c.unread}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-around border-t border-slate-800 px-3 py-1.5">
        <MessageCircle size={16} className="text-indigo-400" />
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-[9px] font-bold text-indigo-300">B</div>
        <ChevronRight size={16} className="text-slate-500" />
      </div>
    </div>
  )
}
