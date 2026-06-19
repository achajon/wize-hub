import { Search, Users, UserCircle, Lock, History, Send } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaCommentDots } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const conversations = [
  {
    initials: "LM",
    name: "Laura Méndez",
    preview: "¿Ya enviaron mi pedido?",
    channel: "WhatsApp",
    icon: FaWhatsapp,
    iconColor: "#25D366",
    time: "2m",
    active: true,
  },
  {
    initials: "CR",
    name: "Carlos Ruiz",
    preview: "¡Gracias por la ayuda!",
    channel: "Gmail",
    icon: SiGmail,
    iconColor: "#EA4335",
    time: "8m",
    active: false,
  },
  {
    initials: "AM",
    name: "Ana Morales",
    preview: "¿Tienen envíos a Xela?",
    channel: "Instagram",
    icon: FaInstagram,
    iconColor: "#E1306C",
    time: "15m",
    active: false,
  },
  {
    initials: "JP",
    name: "Jorge Pérez",
    preview: "Quiero cambiar mi talla",
    channel: "Live Chat",
    icon: FaCommentDots,
    iconColor: "#06B6D4",
    time: "32m",
    active: false,
  },
];

export default function DashboardMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* Acento de marca */}
      <div className="wz-gradient h-1 w-full shrink-0" />

      <div className="grid flex-1 grid-cols-[1fr_1.6fr] lg:grid-cols-[1fr_1.6fr_1.15fr]">
        {/* Columna izquierda: inbox */}
        <div className="flex flex-col border-r border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 px-2.5 py-2">
            <p className="wz-text-gradient text-[11px] font-bold">Bandeja</p>
            <Search size={12} className="text-slate-500" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <div
                key={c.name}
                className={`flex items-start gap-1.5 border-b border-slate-800/70 px-2.5 py-2 ${
                  c.active
                    ? "border-l-2 border-l-indigo-500 bg-indigo-500/10"
                    : "border-l-2 border-l-transparent"
                }`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[9px] font-bold text-indigo-300">
                  {c.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-[10px] font-semibold text-slate-200">
                      {c.name}
                    </p>
                    <span className="shrink-0 text-[8px] text-slate-500">
                      {c.time}
                    </span>
                  </div>
                  <p className="truncate text-[9px] text-slate-400">
                    {c.preview}
                  </p>
                  <span
                    className="flex items-center gap-1 text-[8px] font-medium"
                    style={{ color: c.iconColor }}
                  >
                    <c.icon size={9} />
                    {c.channel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Columna central: mensajes */}
        <div className="flex flex-col border-r border-slate-800">
          <div className="border-b border-slate-800 px-3 py-2">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-100">
              <FaWhatsapp size={11} className="shrink-0" color="#25D366" />
              Laura Méndez
            </p>
            <p className="text-[9px] text-slate-500">WhatsApp · en línea</p>
          </div>
          <div className="flex-1 space-y-2 bg-wz-bg2 px-3 py-2.5">
            <div className="max-w-[80%] rounded-lg rounded-tl-sm bg-slate-800 px-2 py-1.5 text-[10px] leading-snug text-slate-200 shadow-sm">
              ¿Pueden confirmarme si mi pedido #1042 ya fue enviado?
            </div>
            <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-indigo-600 px-2 py-1.5 text-[10px] leading-snug text-white shadow-sm">
              ¡Hola Laura! Sí, salió hoy en la mañana 🚚
            </div>
            <div className="max-w-[80%] rounded-lg rounded-tl-sm bg-slate-800 px-2 py-1.5 text-[10px] leading-snug text-slate-200 shadow-sm">
              Perfecto, muchas gracias 🙌
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-slate-800 px-2.5 py-2">
            <div className="flex-1 rounded-full bg-slate-800 px-2.5 py-1 text-[9px] text-slate-500">
              Responder...
            </div>
            <div className="wz-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
              <Send size={12} />
            </div>
          </div>
        </div>

        {/* Columna derecha: detalles y notas */}
        <div className="hidden lg:flex flex-col space-y-2.5 overflow-y-auto bg-wz-bg px-2.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300">
              LM
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold text-slate-100">
                Laura Méndez
              </p>
              <p className="truncate text-[8px] text-slate-500">
                laura@correo.com
              </p>
            </div>
          </div>

          {/* Asignación por equipo y agente */}
          <div className="flex flex-wrap gap-1">
            <span className="flex items-center gap-1 rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[8px] font-medium text-indigo-300">
              <Users size={9} />
              Soporte
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#06B6D4]/15 px-1.5 py-0.5 text-[8px] font-medium text-[#06B6D4]">
              <UserCircle size={9} />
              Carlos R.
            </span>
          </div>

          {/* Nota privada con mención */}
          <div className="rounded-lg border border-[#06B6D4]/30 bg-[#06B6D4]/10 p-2">
            <p className="mb-0.5 flex items-center gap-1 text-[8px] font-semibold text-[#06B6D4]">
              <Lock size={9} />
              Nota privada
            </p>
            <p className="text-[9px] leading-snug text-slate-300">
              <span className="font-semibold text-indigo-300">@Carlos</span>{" "}
              revisa el historial de pago, parece duplicado.
            </p>
          </div>

          {/* Historial completo del cliente */}
          <div className="rounded-lg border border-slate-800 p-2">
            <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
              <History size={10} className="text-slate-500" />
              Historial
            </p>
            <div className="flex items-center justify-between text-[9px] text-slate-500">
              <span>Cliente desde</span>
              <span className="font-medium text-slate-300">Marzo 2023</span>
            </div>
            <div className="mt-0.5 flex items-center justify-between text-[9px] text-slate-500">
              <span>Conversaciones</span>
              <span className="font-medium text-slate-300">12</span>
            </div>
            <div className="mt-1.5 flex gap-1">
              <span className="rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[8px] font-medium text-indigo-300">
                VIP
              </span>
              <span className="rounded-full bg-[#06B6D4]/15 px-1.5 py-0.5 text-[8px] font-medium text-[#06B6D4]">
                Pago verificado
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
