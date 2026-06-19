import { CheckCircle2, Send, Eye, ArrowRight, Zap, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const templates = [
  {
    name: "Notificación de pedido",
    status: "Aprobada",
    variables: ["{{cliente}}", "{{pedido}}", "{{estado}}"],
    preview: "Hola {{cliente}}, tu pedido {{pedido}} está {{estado}}.",
  },
  {
    name: "Confirmación de cita",
    status: "Aprobada",
    variables: ["{{cliente}}", "{{fecha}}", "{{hora}}"],
    preview: "Recordatorio: tienes una cita el {{fecha}} a las {{hora}}.",
  },
  {
    name: "Actualización de envío",
    status: "Aprobada",
    variables: ["{{cliente}}", "{{tracking}}", "{{tiempo}}"],
    preview: "Tu paquete {{tracking}} llegará en {{tiempo}}.",
  },
  {
    name: "Recordatorio",
    status: "Aprobada",
    variables: ["{{cliente}}", "{{servicio}}"],
    preview: "Hola {{cliente}}, tu {{servicio}} está por vencer.",
  },
  {
    name: "Recuperación de carrito",
    status: "En revisión",
    variables: ["{{cliente}}", "{{items}}"],
    preview: "{{cliente}}, tienes {{items}} esperando en tu carrito.",
  },
];

const campaigns = [
  { name: "Recordatorio citas médicas", sent: 1240, rate: "94%", status: "Activa" },
  { name: "Notificación pedidos Black Friday", sent: 3400, rate: "89%", status: "Activa" },
  { name: "Bienvenida nuevos clientes", sent: 560, rate: "97%", status: "Programada" },
];

export default function TemplatesCampaignsMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <FaWhatsapp size={13} className="shrink-0" color="#25D366" />
        <p className="wz-text-gradient text-[11px] font-bold">Plantillas y Campañas</p>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">
          <CheckCircle2 size={8} />
          Aprobadas por Meta
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800 px-3 py-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-emerald-400">5</p>
          <p className="text-[7px] text-slate-500">Plantillas</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-cyan-400">3</p>
          <p className="text-[7px] text-slate-500">Campañas activas</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-indigo-400">5,200</p>
          <p className="text-[7px] text-slate-500">Enviados hoy</p>
        </div>
      </div>

      {/* Templates */}
      <div className="border-b border-slate-800 px-3 pt-1.5 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200 mb-1">
          <Eye size={10} className="text-indigo-400" />
          Plantillas con variables
        </p>
        <div className="space-y-0.5 max-h-[104px] overflow-hidden">
          {templates.slice(0, 3).map((t) => (
            <div key={t.name} className="rounded-lg border border-slate-800 px-2 py-1">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-[8px] font-semibold text-slate-200">{t.name}</p>
                <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-medium ${
                  t.status === "Aprobada"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-amber-500/15 text-amber-400"
                }`}>
                  {t.status}
                </span>
              </div>
              <p className="text-[7px] text-slate-500 truncate">{t.preview}</p>
              <div className="flex gap-1 mt-0.5">
                {t.variables.map((v) => (
                  <span
                    key={v}
                    className="rounded bg-indigo-500/10 px-1 py-[1px] text-[6px] text-indigo-400"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active campaigns */}
      <div className="flex-1 px-3 pt-1.5 pb-2">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200 mb-1">
          <Zap size={10} className="text-amber-400" />
          Campañas en tiempo real
        </p>
        <div className="space-y-0.5">
          {campaigns.map((c) => (
            <div key={c.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20">
                <Send size={10} className="text-amber-400" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[8px] font-semibold text-slate-200">{c.name}</p>
                <p className="truncate text-[7px] text-slate-500">
                  <Clock size={5} className="mr-0.5 inline" />
                  {c.sent.toLocaleString()} enviados · {c.rate} entrega
                </p>
              </div>
              <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-medium ${
                c.status === "Activa"
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-cyan-500/15 text-cyan-400"
              }`}>
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-3 py-1 flex items-center justify-between">
        <span className="flex items-center gap-1 text-[7px] text-slate-500">
          <Zap size={8} />
          Personalizado y en tiempo real
        </span>
        <span className="flex items-center gap-1 text-[7px] font-medium text-indigo-400">
          Crear campaña <ArrowRight size={8} />
        </span>
      </div>
    </div>
  );
}
