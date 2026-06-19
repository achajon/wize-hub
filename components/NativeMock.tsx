import { Search, MessageCircle, Bell, ArrowLeft, Send } from "lucide-react"
import { FaWhatsapp, FaInstagram, FaCommentDots, FaTelegram } from "react-icons/fa"
import { SiGmail } from "react-icons/si"

const conversations = [
  { initials: "LM", name: "Laura Méndez", preview: "¿Ya enviaron mi pedido?", icon: FaWhatsapp, color: "#25D366", time: "2m", active: true, channel: "WhatsApp" },
  { initials: "CR", name: "Carlos Ruiz", preview: "¡Gracias por la ayuda!", icon: SiGmail, color: "#EA4335", time: "8m", active: false, channel: "Gmail" },
  { initials: "AM", name: "Ana Morales", preview: "¿Tienen envíos a Xela?", icon: FaInstagram, color: "#E1306C", time: "15m", active: false, channel: "Instagram" },
  { initials: "JP", name: "Jorge Pérez", preview: "Quiero cambiar mi talla", icon: FaCommentDots, color: "#06B6D4", time: "32m", active: false, channel: "Live Chat" },
]

export default function NativeMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* App bar */}
      <div className="wz-gradient px-3 pb-1.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <ArrowLeft size={14} className="text-white/80" />
            <p className="text-[11px] font-bold text-white">WizeHub</p>
          </div>
          <Bell size={14} className="text-white/80" />
        </div>
        <div className="mt-1 flex items-center gap-1.5 rounded-lg bg-white/15 px-2 py-1">
          <Search size={10} className="text-white/60" />
          <span className="text-[8px] text-white/60">Buscar conversaciones...</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[7px] font-semibold text-white">Todas</span>
        <span className="text-[7px] font-medium text-slate-500">Abiertas</span>
        <span className="text-[7px] font-medium text-slate-500">Pendientes</span>
        <span className="text-[7px] font-medium text-slate-500">VIP</span>
      </div>

      {/* Inbox list */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((c) => {
          const Icon = c.icon
          return (
            <div
              key={c.name}
              className={`flex items-center gap-2 border-b border-slate-800/70 px-3 py-2 ${
                c.active ? "bg-indigo-500/[0.06]" : ""
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[9px] font-bold text-indigo-300">
                {c.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-[10px] font-semibold text-slate-100">{c.name}</p>
                  <span className="shrink-0 text-[7px] text-slate-500">{c.time}</span>
                </div>
                <p className="truncate text-[8px] text-slate-400">{c.preview}</p>
                <span className="flex items-center gap-1 text-[7px] font-medium" style={{ color: c.color }}>
                  <Icon size={8} />
                  {c.channel}
                </span>
              </div>
              {c.active && (
                <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-[6px] font-bold text-white">1</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-around border-t border-slate-800 bg-wz-bg px-3 py-1.5">
        <MessageCircle size={15} className="text-indigo-400" />
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[8px] font-bold text-indigo-300">A</div>
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[8px] font-bold text-indigo-300">R</div>
      </div>
    </div>
  )
}
