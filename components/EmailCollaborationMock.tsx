import { Lock, AtSign, Eye, CheckCheck, Reply } from "lucide-react"

const emails = [
  {
    from: "Laura Méndez",
    subject: "¿Ya enviaron mi pedido #4382?",
    preview: "Hola, quería saber si mi pedido ya fue despachado. Van 3 días hábiles y no tengo noticias...",
    time: "10:42",
    agent: "Tú",
    agentColor: "text-emerald-400",
    status: "Respondiendo",
    active: true,
  },
  {
    from: "Carlos Ruiz",
    subject: "Facturación marzo",
    preview: "Adjunto la factura del mes de marzo para su revisión. Quedo atento a cualquier corrección.",
    time: "10:15",
    agent: "Ana G.",
    agentColor: "text-sky-400",
    status: "Leyendo",
    active: false,
  },
  {
    from: "Jorge Pérez",
    subject: "Solicitud de cambio de talla",
    preview: "Compré una camisa talla M pero me queda grande. ¿Puedo solicitar un cambio por talla S?",
    time: "09:53",
    agent: "Carlos R.",
    agentColor: "text-violet-400",
    status: "Nota privada",
    active: false,
  },
  {
    from: "Ana Morales",
    subject: "Envíos a Quetzaltenango",
    preview: "Buenos días, ¿realizan envíos a Xela? Me interesa un producto pero vivo fuera de la capital.",
    time: "09:20",
    agent: "—",
    agentColor: "text-slate-500",
    status: "Sin asignar",
    active: false,
  },
]

export default function EmailCollaborationMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <div className="flex -space-x-1.5">
          <span className="z-30 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[6px] font-bold text-white ring-1 ring-slate-900">T</span>
          <span className="z-20 flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 text-[6px] font-bold text-white ring-1 ring-slate-900">A</span>
          <span className="z-10 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[6px] font-bold text-white ring-1 ring-slate-900">C</span>
        </div>
        <span className="text-[8px] text-slate-400">
          <span className="font-semibold text-slate-200">3 agentes</span> conectados
        </span>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">
          <CheckCheck size={8} className="mr-0.5 inline-block" />
          Sin duplicados
        </span>
      </div>

      <div className="flex-1">
        {emails.map((email, i) => (
          <div
            key={i}
             className={`flex items-start gap-2 border-b border-slate-800/70 px-3 py-1.5 ${email.active ? "bg-indigo-500/10" : ""}`}
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-700 text-[8px] font-bold text-slate-300">
              {email.from.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="truncate text-[9px] font-semibold text-slate-200">
                  {email.from}
                </p>
                <div className="flex shrink-0 items-center gap-1">
                  {email.active && (
                    <span className="flex items-center gap-0.5 text-[7px] text-emerald-400">
                      <Reply size={8} />
                      {email.status}
                    </span>
                  )}
                  <span className="text-[7px] text-slate-500">{email.time}</span>
                </div>
              </div>
              <p className="truncate text-[8px] font-medium text-slate-400">
                {email.subject}
              </p>
              <p className="line-clamp-1 text-[7px] text-slate-500">
                {email.preview}
              </p>
              <div className="mt-0.5 flex items-center gap-2">
                <span className={`text-[6px] font-medium ${email.agentColor}`}>
                  <Eye size={7} className="mr-0.5 inline-block" />
                  {email.agent}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 px-3 py-1.5">
        <p className="flex items-center gap-1 text-[8px] font-semibold text-[#06B6D4]">
          <Lock size={8} />
          Notas privadas
        </p>
        <div className="mt-1 rounded-lg border border-[#06B6D4]/30 bg-[#06B6D4]/10 p-1.5">
          <p className="flex items-center justify-between text-[7px] font-medium text-[#06B6D4]">
            Ana G.
            <span className="text-slate-500">hace 2m</span>
          </p>
          <p className="mt-0.5 text-[8px] leading-snug text-slate-300">
            @Carlos R. revisa el pedido de Laura, yo tomo el de facturación
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 border-t border-slate-800 px-2 py-1.5">
        <div className="flex-1 rounded-full bg-slate-800 px-2 py-0.5 text-[8px] text-slate-500">
          Nota para tu equipo...
        </div>
        <AtSign size={11} className="text-slate-500" />
      </div>
    </div>
  )
}
