import { Users, UserCircle, BarChart3, RefreshCw } from "lucide-react"

const agents = [
  { name: "Carlos R.", team: "Soporte", active: 3, pending: 2, status: "Disponible", color: "text-emerald-400", bg: "bg-emerald-500/15" },
  { name: "Ana G.", team: "Ventas", active: 5, pending: 0, status: "Ocupado", color: "text-amber-400", bg: "bg-amber-500/15" },
  { name: "Luis M.", team: "Soporte", active: 2, pending: 1, status: "Disponible", color: "text-emerald-400", bg: "bg-emerald-500/15" },
  { name: "Sofía H.", team: "Ventas", active: 4, pending: 3, status: "Descanso", color: "text-slate-400", bg: "bg-slate-500/15" },
]

export default function AssignmentMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2.5">
        <BarChart3 size={13} className="text-slate-500" />
        <p className="wz-text-gradient text-[11px] font-bold">Distribución de carga</p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[8px] font-medium text-indigo-300">Round-robin</span>
        <span className="rounded-full bg-[#06B6D4]/15 px-2 py-0.5 text-[8px] font-medium text-[#06B6D4]">Por habilidad</span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-medium text-emerald-400">Automático</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {agents.map((a) => (
          <div key={a.name} className="flex items-center gap-2 border-b border-slate-800/70 px-3 py-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[9px] font-bold text-indigo-300">
              {a.name.split(" ").map(s => s[0]).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="truncate text-[10px] font-semibold text-slate-200">{a.name}</p>
                <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[7px] font-medium ${a.bg} ${a.color}`}>
                  {a.status}
                </span>
              </div>
              <p className="flex items-center gap-1.5 text-[8px] text-slate-500">
                <Users size={8} />{a.team}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-[8px] text-slate-400">
              <span className="text-center">
                <span className="block text-[10px] font-semibold text-slate-200">{a.active}</span>
                Activas
              </span>
              <span className="text-center">
                <span className="block text-[10px] font-semibold text-amber-400">{a.pending}</span>
                Pend.
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 px-3 py-2 text-[8px] text-slate-500">
        <span className="flex items-center gap-1"><RefreshCw size={10} />Actualizado hace 30s</span>
        <span className="font-medium text-indigo-300">4 agentes</span>
      </div>
    </div>
  )
}
