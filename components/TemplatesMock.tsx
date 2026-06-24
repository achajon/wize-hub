import { FileText, Bold, Italic, Variable, Eye } from "lucide-react"

const templates = [
  { name: "Bienvenida", category: "Ventas", content: "Hola {nombre}, gracias por tu compra. Tu pedido {pedido} está en proceso." },
  { name: "Seguimiento", category: "Soporte", content: "Estimado {nombre}, te escribimos para dar seguimiento a tu caso {ticket}." },
  { name: "Facturación", category: "Finanzas", content: "Adjunto la factura {factura} correspondiente a {mes}. Saludos cordiales." },
]

export default function TemplatesMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <FileText size={12} className="text-slate-400" />
        <span className="text-[9px] font-semibold text-slate-100">Mis Plantillas</span>
        <span className="ml-auto rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[7px] font-medium text-indigo-400">3 plantillas</span>
      </div>

      <div className="flex flex-1 gap-0">
        <div className="w-2/5 border-r border-slate-800">
          {templates.map((t, i) => (
            <div
              key={i}
              className={`border-b border-slate-800/70 px-2 py-1.5 ${i === 0 ? "bg-indigo-500/10" : ""}`}
            >
              <p className="text-[8px] font-semibold text-slate-200">{t.name}</p>
              <span className="rounded-full bg-slate-800 px-1 py-0.5 text-[6px] text-slate-400">{t.category}</span>
            </div>
          ))}
        </div>

        <div className="flex w-3/5 flex-col">
          <div className="flex items-center gap-1 border-b border-slate-800 px-2 py-1">
            <Bold size={10} className="text-slate-500" />
            <Italic size={10} className="text-slate-500" />
            <Variable size={10} className="text-indigo-400" />
            <Eye size={10} className="ml-auto text-slate-500" />
          </div>
          <div className="flex-1 p-2">
            <p className="text-[8px] font-medium text-slate-400">Asunto:</p>
            <p className="mt-0.5 rounded bg-slate-800 px-1.5 py-1 text-[8px] text-slate-200">
              Bienvenido a {">"}{" "}{"{nombre}"}
            </p>
            <p className="mt-1.5 text-[8px] font-medium text-slate-400">Cuerpo:</p>
            <div className="mt-0.5 space-y-1 rounded bg-slate-800 p-1.5">
              <p className="text-[7px] leading-relaxed text-slate-300">
                Hola <span className="rounded bg-indigo-500/20 px-0.5 text-indigo-300">{`{nombre}`}</span>,
              </p>
              <p className="text-[7px] leading-relaxed text-slate-300">
                Gracias por contactarnos. Hemos recibido tu solicitud
                <span className="rounded bg-indigo-500/20 px-0.5 text-indigo-300">{` {ticket}`}</span>
                y la hemos asignado a nuestro equipo.
              </p>
              <p className="text-[7px] leading-relaxed text-slate-300">
                Te responderemos en máximo 24 hrs hábiles.
              </p>
              <div className="mt-1 rounded border border-dashed border-slate-600 p-1">
                <p className="text-[6px] font-medium text-indigo-400">
                  <Variable size={7} className="mr-0.5 inline-block" />
                  Variables disponibles: {"{nombre}"}, {"{email}"}, {"{ticket}"}, {"{pedido}"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
