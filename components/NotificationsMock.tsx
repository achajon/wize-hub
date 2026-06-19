import { ArrowLeft, Bell, BellRing, BellOff, Volume2, VolumeX, Star } from "lucide-react"
import { FaWhatsapp, FaInstagram, FaCommentDots, FaTelegram } from "react-icons/fa"
import { SiGmail } from "react-icons/si"

const channels = [
  { name: "WhatsApp", icon: FaWhatsapp, color: "#25D366", alert: true, vip: true },
  { name: "Live Chat", icon: FaCommentDots, color: "#06B6D4", alert: true, vip: false },
  { name: "Gmail", icon: SiGmail, color: "#EA4335", alert: false, vip: true },
  { name: "Instagram", icon: FaInstagram, color: "#E1306C", alert: false, vip: false },
  { name: "Telegram", icon: FaTelegram, color: "#0088CC", alert: true, vip: false },
]

const vipConversations = [
  { name: "Laura Méndez", channel: "WhatsApp", alert: true },
  { name: "Jorge Pérez", channel: "Live Chat", alert: true },
]

export default function NotificationsMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* Header */}
      <div className="wz-gradient px-3 pb-2 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="flex h-4 w-4 items-center justify-center rounded-md bg-white/20 text-[7px] font-bold text-white">W</div>
            <span className="text-[10px] font-bold text-white/80">WizeHub</span>
          </div>
          <div className="flex items-center gap-2">
            <ArrowLeft size={12} className="text-white/60" />
            <p className="text-[10px] font-semibold text-white">Notificaciones</p>
          </div>
        </div>
      </div>

      {/* Silencio total */}
      <div className="mx-3 mt-2 flex items-center justify-between rounded-xl border border-slate-800 px-3 py-2">
        <div className="flex items-center gap-2">
          <BellOff size={14} className="text-slate-400" />
          <div>
            <p className="text-[10px] font-semibold text-slate-100">Modo silencio</p>
            <p className="text-[8px] text-slate-500">Sin sonidos ni vibración</p>
          </div>
        </div>
        <div className="h-4 w-7 rounded-full bg-slate-800 p-0.5">
          <div className="h-3 w-3 rounded-full bg-slate-600" />
        </div>
      </div>

      {/* Notificaciones por canal */}
      <p className="px-3 pb-1 pt-3 text-[8px] font-semibold uppercase tracking-wide text-slate-500">Canales</p>
      <div className="mx-3 space-y-1">
        {channels.map((ch) => {
          const Icon = ch.icon
          return (
            <div key={ch.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2.5 py-2">
              <Icon size={14} color={ch.color} />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold text-slate-100">{ch.name}</p>
                <p className="text-[7px] text-slate-500">
                  {ch.alert ? "Sonido activo" : "Solo silencioso"}
                  {ch.vip && " · Solo alertas VIP"}
                </p>
              </div>
              {ch.alert ? <Volume2 size={13} className="text-emerald-400" /> : <VolumeX size={13} className="text-slate-600" />}
            </div>
          )
        })}
      </div>

      {/* Conversaciones VIP con alerta */}
      <p className="flex items-center gap-1 px-3 pb-1 pt-3 text-[8px] font-semibold uppercase tracking-wide text-slate-500">
        <Star size={9} className="text-amber-400" /> Conversaciones destacadas
      </p>
      <div className="mx-3 space-y-1">
        {vipConversations.map((c) => (
          <div key={c.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2.5 py-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[8px] font-bold text-indigo-300">
              {c.name.split(" ").map(s => s[0]).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold text-slate-100">{c.name}</p>
              <p className="text-[7px] text-slate-500">{c.channel} · Siempre alertar</p>
            </div>
            <BellRing size={12} className="text-emerald-400" />
          </div>
        ))}
      </div>
    </div>
  )
}
