import { BarChart3, TrendingUp, Clock, MessageCircle, Users } from "lucide-react"

const metrics = [
  { label: "CSAT", value: "4.8", change: "+0.2", color: "text-emerald-400" },
  { label: "Tpo. Respuesta", value: "1.2m", change: "-15%", color: "text-emerald-400" },
  { label: "Resolución 1er contacto", value: "87%", change: "+5%", color: "text-emerald-400" },
  { label: "Volumen hoy", value: "342", change: "+12%", color: "text-amber-400" },
]

const channels = [
  { name: "WhatsApp", pct: 45, color: "bg-[#25D366]" },
  { name: "Live Chat", pct: 25, color: "bg-[#06B6D4]" },
  { name: "Email", pct: 15, color: "bg-[#EA4335]" },
  { name: "Instagram", pct: 10, color: "bg-[#E1306C]" },
  { name: "Otros", pct: 5, color: "bg-slate-500" },
]

export default function ReportsMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2.5">
        <BarChart3 size={13} className="text-slate-500" />
        <p className="wz-text-gradient text-[11px] font-bold">Reportes en tiempo real</p>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-medium text-emerald-400">En vivo</span>
      </div>

      <div className="grid grid-cols-2 gap-2 border-b border-slate-800 px-3 py-2.5">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-slate-800 p-2 text-center">
            <p className={`text-[13px] font-extrabold ${m.color}`}>{m.value}</p>
            <p className="text-[8px] text-slate-500">{m.label}</p>
            <p className={`text-[7px] ${m.change.startsWith("+") ? "text-emerald-500" : "text-red-400"}`}>{m.change}</p>
          </div>
        ))}
      </div>

      <div className="flex-1 px-3 py-2.5">
        <p className="mb-2 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
          <TrendingUp size={10} className="text-slate-500" />
          Volumen por canal
        </p>
        <div className="space-y-1.5">
          {channels.map((ch) => (
            <div key={ch.name}>
              <div className="flex items-center justify-between text-[8px] text-slate-500">
                <span>{ch.name}</span>
                <span>{ch.pct}%</span>
              </div>
              <div className="mt-0.5 h-1.5 w-full rounded-full bg-slate-800">
                <div className={`h-1.5 rounded-full ${ch.color}`} style={{ width: `${ch.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <p className="mb-2 mt-3 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
          <Users size={10} className="text-slate-500" />
          Productividad por agente
        </p>
        {[
          { name: "Carlos R.", conv: 24, csat: 4.9 },
          { name: "Ana G.", conv: 18, csat: 4.7 },
          { name: "Luis M.", conv: 15, csat: 4.5 },
        ].map((a) => (
          <div key={a.name} className="flex items-center justify-between border-b border-slate-800/70 py-1 text-[8px] text-slate-500">
            <span className="font-medium text-slate-300">{a.name}</span>
            <span className="flex items-center gap-2">
              <span>{a.conv} conv.</span>
              <span className="text-emerald-400">CSAT {a.csat}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
