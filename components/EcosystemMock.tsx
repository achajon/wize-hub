import { ShoppingBag, Calendar, Users, Zap, ArrowRight } from "lucide-react"
import { FaSalesforce, FaShopify } from "react-icons/fa"
import { SiHubspot, SiGooglecalendar } from "react-icons/si"

const connectedApps = [
  { name: "Salesforce", icon: FaSalesforce, color: "#00A1E0" },
  { name: "Shopify", icon: FaShopify, color: "#96BF47" },
  { name: "HubSpot", icon: SiHubspot, color: "#FF7A59" },
  { name: "Google Calendar", icon: SiGooglecalendar, color: "#4285F4" },
]

const recentOrders = [
  { id: "#4821", product: "Audífonos BT", total: "Q249", status: "En ruta" },
  { id: "#4790", product: "Bolso tote", total: "Q189", status: "Entregado" },
]

export default function EcosystemMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="border-b border-slate-800 px-3 py-2">
        <p className="text-[11px] font-semibold text-slate-100">Laura Méndez</p>
        <p className="text-[8px] text-slate-500">la***@correo.com · Cliente desde Mar 2023</p>
      </div>

      {/* Connected apps strip */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <Zap size={11} className="text-indigo-400" />
        <span className="text-[8px] font-semibold text-indigo-300">Conectado:</span>
        <div className="flex items-center gap-1.5">
          {connectedApps.map((app) => {
            const Icon = app.icon
            return (
              <div key={app.name} className="flex items-center gap-1 rounded-full bg-slate-800 px-1.5 py-0.5" title={app.name}>
                <Icon size={10} color={app.color} />
                <span className="text-[7px] text-slate-400">{app.name}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Data sections */}
      <div className="flex-1 space-y-2 overflow-y-auto px-3 py-2.5">
        {/* Customer data */}
        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <Users size={10} className="text-indigo-400" />
            Datos del cliente
          </p>
          <div className="grid grid-cols-2 gap-1 text-[8px] text-slate-500">
            <span>Email: la***@correo.com</span>
            <span>Tel: +502 5555-1212</span>
            <span>Tipo: VIP</span>
            <span>Total compras: Q3,240</span>
          </div>
        </div>

        {/* Orders */}
        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <ShoppingBag size={10} className="text-emerald-400" />
            Órdenes recientes
          </p>
          {recentOrders.map((o) => (
            <div key={o.id} className="flex items-center justify-between border-b border-slate-800/70 py-1 last:border-0">
              <div>
                <p className="text-[8px] font-medium text-slate-300">{o.id} · {o.product}</p>
                <p className="text-[7px] text-slate-500">{o.total}</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">{o.status}</span>
            </div>
          ))}
        </div>

        {/* Calendar */}
        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <Calendar size={10} className="text-cyan-400" />
            Próxima cita
          </p>
          <div className="flex items-center justify-between text-[8px] text-slate-500">
            <span>📅 Seguimiento post-venta</span>
            <span className="font-medium text-slate-300">Hoy 3:00 PM</span>
          </div>
        </div>
      </div>

      {/* Bridge indicator */}
      <div className="flex items-center justify-center gap-2 border-t border-slate-800 px-3 py-1.5 text-[8px] text-indigo-300">
        <span>Salesforce</span>
        <ArrowRight size={10} />
        <span>Shopify</span>
        <ArrowRight size={10} />
        <span>Calendar</span>
        <span className="rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[7px] font-medium text-indigo-300">WizeHub puente</span>
      </div>
    </div>
  )
}
