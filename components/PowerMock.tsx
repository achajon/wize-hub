import { MessageCircle, FileText, BarChart3, GitBranch, Settings, Users, ShieldCheck, Smartphone } from "lucide-react"

const features = [
  { icon: MessageCircle, label: "Bandeja", desc: "Todas las conversaciones" },
  { icon: FileText, label: "Plantillas", desc: "Aprobadas por Meta" },
  { icon: BarChart3, label: "Reportes", desc: "CSAT, volumen, SLA" },
  { icon: GitBranch, label: "Flujos", desc: "Automatizaciones con IA" },
  { icon: Users, label: "Equipos", desc: "Agentes y asignaciones" },
  { icon: Settings, label: "Configuración", desc: "SLAs, roles, canales" },
  { icon: ShieldCheck, label: "Seguridad", desc: "SSO, auditoría" },
  { icon: Smartphone, label: "App", desc: "iOS y Android" },
]

export default function PowerMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* Header */}
      <div className="wz-gradient px-3 pb-2 pt-1">
        <div className="flex items-center gap-1">
          <div className="flex h-4 w-4 items-center justify-center rounded-md bg-white/20 text-[7px] font-bold text-white">W</div>
          <span className="text-[10px] font-bold text-white/80">WizeHub</span>
          <span className="ml-auto rounded-full bg-white/15 px-1.5 py-0.5 text-[7px] font-medium text-white">v3.2.1</span>
        </div>
      </div>

      {/* Feature grid centered */}
      <div className="flex flex-1 items-center justify-center px-4 pb-2">
        <div className="grid grid-cols-2 gap-2 w-full">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.label} className="flex flex-col items-center justify-center rounded-xl border border-slate-800 px-2 py-3 text-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15">
                  <Icon size={13} className="text-indigo-300" />
                </div>
                <p className="mt-1 text-[9px] font-semibold text-slate-100">{f.label}</p>
                <p className="text-[7px] text-slate-400">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Sync status */}
      <div className="border-t border-slate-800 px-3 py-1.5 text-center text-[7px] text-slate-500">
        Sincronizado · hace 5s
      </div>
    </div>
  )
}
