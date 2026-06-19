import { CheckCircle2, MessageSquare, FileText, Phone, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const templates = [
  { name: "Confirmación de pedido", status: "Aprobada", lang: "es" },
  { name: "Recordatorio de cita", status: "Aprobada", lang: "es" },
  { name: "Notificación de envío", status: "Aprobada", lang: "es" },
  { name: "Recuperación de carrito", status: "Pendiente", lang: "es" },
];

const receivedCount = 2;
const sentCount = 1;

export default function WhatsAppApiMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <FaWhatsapp size={13} className="shrink-0" color="#25D366" />
        <p className="wz-text-gradient text-[11px] font-bold">API WhatsApp Business</p>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Conectado
        </span>
      </div>

      {/* Connected number */}
      <div className="border-b border-slate-800 px-3 py-1.5">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-300 mb-0.5">
          <Phone size={10} className="text-emerald-400" />
          Número verificado
        </p>
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2 space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20">
              <CheckCircle2 size={12} className="text-emerald-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold text-slate-100">+52 55 1234 5678</p>
              <p className="text-[8px] text-slate-500">Cuenta empresarial verificada por Meta</p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">
              Activo
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1 text-[7px]">
            <div className="rounded-md bg-slate-900/80 px-1.5 py-1">
              <p className="text-slate-500">WABA ID</p>
              <p className="font-medium text-slate-300">123456789</p>
            </div>
            <div className="rounded-md bg-slate-900/80 px-1.5 py-1">
              <p className="text-slate-500">Nombre comercial</p>
              <p className="font-medium text-slate-300">WizeHub</p>
            </div>
            <div className="rounded-md bg-slate-900/80 px-1.5 py-1">
              <p className="text-slate-500">Calidad del número</p>
              <p className="font-medium text-emerald-400">Alta</p>
            </div>
            <div className="rounded-md bg-slate-900/80 px-1.5 py-1">
              <p className="text-slate-500">Correo del contacto</p>
              <p className="font-medium text-slate-300">ventas@wizehub.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* HSM Templates */}
      <div className="border-b border-slate-800 px-3 pt-1.5 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200 mb-0.5">
          <FileText size={10} className="text-indigo-400" />
          Plantillas HSM
        </p>
        <div className="space-y-0.5">
          {templates.map((t) => (
            <div key={t.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1">
              <div className="min-w-0 flex-1">
                <p className="text-[8px] font-medium text-slate-300">{t.name}</p>
                <p className="text-[7px] text-slate-500">{t.lang.toUpperCase()}</p>
              </div>
              <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-medium ${
                t.status === "Aprobada"
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-amber-500/15 text-amber-400"
              }`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-3 pt-2 pb-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/30 px-3 py-3 text-center">
            <MessageSquare size={12} className="mx-auto mb-1 text-emerald-400" />
            <p className="text-lg font-bold text-emerald-400">{receivedCount}</p>
            <p className="text-[8px] text-slate-400">Mensajes recibidos</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/30 px-3 py-3 text-center">
            <MessageSquare size={12} className="mx-auto mb-1 text-indigo-400" />
            <p className="text-lg font-bold text-indigo-400">{sentCount}</p>
            <p className="text-[8px] text-slate-400">Mensajes enviados</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-3 py-1 flex items-center justify-between">
        <span className="text-[7px] text-slate-500">Todo listo para enviar y recibir</span>
        <span className="flex items-center gap-1 text-[7px] font-medium text-indigo-400">
          Abrir panel <ArrowRight size={8} />
        </span>
      </div>
    </div>
  );
}
