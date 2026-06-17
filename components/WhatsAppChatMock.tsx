import {
  ChevronLeft,
  Phone,
  Video,
  Smile,
  Paperclip,
  Mic,
  CheckCheck,
  Coffee,
} from "lucide-react";

export default function WhatsAppChatMock() {
  return (
    <div className="flex h-full flex-col bg-[#0b141a]">
      {/* Header de la conversación */}
      <div className="flex items-center gap-2 bg-[#202c33] px-3 py-2.5">
        <ChevronLeft size={18} className="text-slate-300" />
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-700/80 text-white">
          <Coffee size={15} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-white">
            Café Aurora
          </p>
          <p className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            en línea
          </p>
        </div>
        <Video size={16} className="text-slate-300" />
        <Phone size={15} className="text-slate-300" />
      </div>

      {/* Hilo de conversación */}
      <div className="flex-1 space-y-2.5 px-2.5 py-3">
        {/* Plantilla aprobada */}
        <div className="max-w-[85%] rounded-lg rounded-tl-sm bg-[#202c33] px-2.5 py-2 text-[11.5px] text-slate-100 shadow">
          <p className="leading-snug">
            ¡Hola! 👋 Bienvenido a{" "}
            <span className="font-semibold">Café Aurora</span>. ¿En qué
            podemos ayudarte hoy?
          </p>
          <span className="mt-1 block text-right text-[9px] text-slate-400">
            10:32
          </span>
        </div>

        {/* Mensaje entrante del cliente */}
        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-[#005c4b] px-2.5 py-1.5 text-[11.5px] text-slate-50 shadow">
          <p>Quiero hacer un pedido 🙋‍♀️</p>
          <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-emerald-200/80">
            10:33
            <CheckCheck size={12} className="text-sky-300" />
          </span>
        </div>

        {/* Confirmación automática */}
        <div className="max-w-[85%] rounded-lg rounded-tl-sm bg-[#202c33] px-2.5 py-1.5 text-[11.5px] text-slate-100 shadow">
          <p className="leading-snug">
            Perfecto, un agente te atenderá enseguida. Tu pedido{" "}
            <span className="font-semibold">#1042</span> quedó registrado ✅
          </p>
          <span className="mt-0.5 block text-right text-[9px] text-slate-400">
            10:33
          </span>
        </div>

        {/* Segundo mensaje entrante del cliente */}
        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-[#005c4b] px-2.5 py-1.5 text-[11.5px] text-slate-50 shadow">
          <p>Gracias 🙌 ¿Cuánto tiempo tarda en estar listo?</p>
          <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-emerald-200/80">
            10:34
            <CheckCheck size={12} className="text-sky-300" />
          </span>
        </div>
      </div>

      {/* Barra de entrada de mensaje */}
      <div className="flex items-center gap-2 bg-[#202c33] px-2.5 py-2 pb-4">
        <Smile size={17} className="text-slate-400" />
        <div className="flex-1 rounded-full bg-[#2a3942] px-3 py-1.5 text-[10px] text-slate-500">
          Escribe un mensaje
        </div>
        <Paperclip size={16} className="text-slate-400" />
        <Mic size={16} className="text-slate-400" />
      </div>
    </div>
  );
}
