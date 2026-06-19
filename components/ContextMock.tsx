import { History, ShoppingCart, Ticket, FileText, Clock } from "lucide-react"

export default function ContextMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="border-b border-slate-800 px-3 py-2">
        <p className="text-[11px] font-semibold text-slate-100">Laura Méndez</p>
        <p className="text-[8px] text-slate-500">la****@correo.com · Cliente desde Mar 2023</p>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-3 py-2.5">
        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <ShoppingCart size={10} className="text-slate-500" />
            Último pedido
          </p>
          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>#4821 · Q329.00</span>
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-medium text-emerald-400">En ruta</span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <Ticket size={10} className="text-slate-500" />
            Tickets abiertos
          </p>
          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>Soporte · Alta prioridad</span>
            <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[7px] font-medium text-amber-400">Hace 2h</span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <History size={10} className="text-slate-500" />
            Conversaciones recientes
          </p>
          <div className="space-y-1">
            {[
              { channel: "WhatsApp", preview: "¿Ya enviaron mi pedido?", time: "Hoy 10:30", color: "#25D366" },
              { channel: "Email", preview: "Factura del mes", time: "Ayer 14:15", color: "#EA4335" },
            ].map((c, i) => (
              <div key={i} className="flex items-center justify-between text-[8px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.preview}
                </span>
                <span>{c.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 p-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
            <FileText size={10} className="text-slate-500" />
            Notas internas
          </p>
          <p className="text-[9px] leading-snug text-slate-400">
            <span className="font-semibold text-indigo-300">@Carlos</span> Cliente frecuente, prioridad alta en seguimiento.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 px-3 py-2 text-[8px] text-slate-500">
        <span className="flex items-center gap-1"><Clock size={9} />SLA: 12h restantes</span>
        <span className="font-medium text-indigo-300">Ver historial completo</span>
      </div>
    </div>
  )
}
