import { Search, ChevronDown } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaCommentDots, FaTelegram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const filters = [
  { label: "Agente", value: "Todos" },
  { label: "Equipo", value: "Todos" },
  { label: "Estado", value: "Abiertas" },
  { label: "Prioridad", value: "Todas" },
  { label: "Etiqueta", value: "Todas" },
];

const inboxItems = [
  {
    name: "Laura Méndez",
    preview: "¿Ya enviaron mi pedido?",
    icon: FaWhatsapp,
    color: "#25D366",
    time: "2m",
    status: "Abierto",
    statusClass: "bg-emerald-500/15 text-emerald-400",
    priority: "Alta",
  },
  {
    name: "Jorge Pérez",
    preview: "Quiero cambiar mi talla",
    icon: FaCommentDots,
    color: "#06B6D4",
    time: "5m",
    status: "Pendiente",
    statusClass: "bg-amber-500/15 text-amber-400",
    priority: "Media",
  },
  {
    name: "Carlos Ruiz",
    preview: "Factura del mes de marzo",
    icon: SiGmail,
    color: "#EA4335",
    time: "12m",
    status: "Abierto",
    statusClass: "bg-emerald-500/15 text-emerald-400",
    priority: "Baja",
  },
  {
    name: "Ana Morales",
    preview: "¿Tienen envíos a Xela?",
    icon: FaInstagram,
    color: "#E1306C",
    time: "20m",
    status: "Cerrado",
    statusClass: "bg-slate-500/15 text-slate-400",
    priority: "Media",
  },
  {
    name: "Diego Sánchez",
    preview: "Necesito soporte técnico",
    icon: FaTelegram,
    color: "#0088CC",
    time: "35m",
    status: "Pendiente",
    statusClass: "bg-amber-500/15 text-amber-400",
    priority: "Alta",
  },
];

export default function UnifiedInboxMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* Acento de marca */}
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Buscador: respuestas en milisegundos */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2.5">
        <Search size={13} className="text-slate-500" />
        <span className="flex-1 truncate text-[10px] text-slate-500">
          Buscar por cliente o contenido...
        </span>
        <span className="rounded-full bg-[#06B6D4]/15 px-2 py-0.5 text-[8px] font-semibold text-[#06B6D4]">
          ⚡ 14 ms
        </span>
      </div>

      {/* Filtros por agente, equipo, estado, prioridad o etiqueta */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800 px-3 py-2">
        {filters.map((f) => (
          <span
            key={f.label}
            className="flex shrink-0 items-center gap-1 rounded-full border border-slate-700 px-2 py-1 text-[9px] font-medium text-slate-300"
          >
            {f.label}: {f.value}
            <ChevronDown size={9} className="text-slate-500" />
          </span>
        ))}
      </div>

      {/* Bandeja mezclando todos los canales */}
      <div className="flex-1 overflow-y-auto">
        {inboxItems.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2 border-b border-slate-800/70 px-3 py-2"
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: `${item.color}1a` }}
            >
              <item.icon size={13} color={item.color} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="truncate text-[10px] font-semibold text-slate-200">
                  {item.name}
                </p>
                <span className="shrink-0 text-[8px] text-slate-500">
                  {item.time}
                </span>
              </div>
              <p className="truncate text-[9px] text-slate-500">
                {item.preview}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span
                className={`rounded-full px-1.5 py-0.5 text-[7px] font-semibold ${item.statusClass}`}
              >
                {item.status}
              </span>
              <span className="text-[7px] text-slate-500">
                {item.priority}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
