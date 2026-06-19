import {
  MessageCircle,
  CheckCircle2,
  FileText,
  Smile,
  Paperclip,
  Send,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";

interface Props {
  variant?: "phone" | "desktop";
}

const products = [
  { emoji: "🎧", name: "Audífonos BT", price: 249 },
  { emoji: "👜", name: "Bolso tote", price: 189 },
  { emoji: "⌚", name: "Reloj deportivo", price: 399 },
  { emoji: "👟", name: "Tenis urbanos", price: 329 },
  { emoji: "🕶️", name: "Lentes de sol", price: 149 },
  { emoji: "🧴", name: "Crema facial", price: 99 },
  { emoji: "🎒", name: "Mochila casual", price: 219 },
  { emoji: "📱", name: "Funda celular", price: 79 },
];

export default function LiveChatMock({ variant = "phone" }: Props) {
  const isDesktop = variant === "desktop";

  return (
    <div className="relative h-full overflow-hidden bg-white">
      {/* Página web de fondo, para mostrar que el chat es un widget flotante */}
      <div className="absolute inset-0">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <div className="wz-gradient h-5 w-5 rounded-full" />
            <span className="text-[12px] font-bold text-slate-700">
              mitienda.com
            </span>
          </div>
          <ShoppingCart size={15} className="text-slate-400" />
        </div>

        <div className="wz-gradient-dark m-3 rounded-xl px-4 py-5 text-white">
          <p className="text-[13px] font-bold">Envíos gratis hoy 🚚</p>
          <p className="text-[10px] text-white/80">
            En compras mayores a Q200
          </p>
        </div>

        <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Productos destacados
        </p>

        <div
          className={`grid gap-2 px-3 ${isDesktop ? "grid-cols-4" : "grid-cols-2"}`}
        >
          {products.map((product) => (
            <div
              key={product.name}
              className="rounded-lg border border-slate-100 p-2"
            >
              <div className="mb-1.5 flex h-12 items-center justify-center rounded-md bg-indigo-50 text-xl">
                {product.emoji}
              </div>
              <p className="truncate text-[9px] font-semibold text-slate-600">
                {product.name}
              </p>
              <p className="text-[9px] font-bold text-indigo-600">
                Q{product.price}
              </p>
            </div>
          ))}
        </div>

        <p className="px-3 pb-1.5 pt-3 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Categorías
        </p>
        <div className="flex flex-wrap gap-1.5 px-3">
          {["Hogar", "Electrónica", "Ropa", "Belleza", "Deportes"].map(
            (label) => (
              <span
                key={label}
                className="rounded-full border border-slate-200 px-2.5 py-1 text-[9px] font-medium text-slate-500"
              >
                {label}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Widget de chat: panel flotante anclado a la esquina, no a toda la pantalla */}
      <div
          className={
            isDesktop
              ? "absolute bottom-6 right-2 sm:right-5 z-10 flex w-[200px] sm:w-[220px] flex-col rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
              : "absolute bottom-16 left-7 right-2 top-14 z-10 flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
          }
      >
        {/* Header con marca propia */}
        <div
          className={`wz-gradient flex items-center gap-2 px-3 text-white ${isDesktop ? "py-1.5" : "py-3"}`}
        >
          <div
            className={`relative flex shrink-0 items-center justify-center rounded-full bg-white/20 ${isDesktop ? "h-6 w-6" : "h-8 w-8"}`}
          >
            <MessageCircle size={isDesktop ? 13 : 16} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold">
              Soporte WizeHub
            </p>
            {!isDesktop && (
              <p className="text-[10px] text-white/80">
                Normalmente responde en minutos
              </p>
            )}
          </div>
        </div>

        {/* Formulario previo ya completado */}
        <div
          className={`mx-2 rounded-lg border border-slate-200 bg-white px-2 shadow-sm ${isDesktop ? "mt-1 py-1" : "mt-2.5 py-2"}`}
        >
          <p className="mb-0.5 flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
            <CheckCircle2 size={10} />
            Formulario previo completado
          </p>
          <p className="text-[9px] text-slate-500">
            Ana López · ana@correo.com
          </p>
        </div>

        {/* Hilo de conversación */}
        <div
          className={`bg-slate-50 px-2 ${isDesktop ? "space-y-1 py-1.5" : "flex-1 space-y-2.5 overflow-y-auto py-3"}`}
        >
          {/* Mensaje proactivo */}
          <div
            className={`max-w-[85%] rounded-lg rounded-tl-sm bg-white px-2 text-[10.5px] text-slate-700 shadow ${isDesktop ? "py-1" : "py-2"}`}
          >
            <p className="leading-snug">
              👋 ¿Tienes dudas sobre tu envío? ¡Aquí estamos para ayudarte!
            </p>
            <span className="mt-1 block text-right text-[8px] text-slate-400">
              Mensaje proactivo
            </span>
          </div>

          {/* Cliente envía un archivo */}
          <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-indigo-600 px-2 py-1.5 text-[10.5px] text-white shadow">
            <p>Aquí está mi comprobante de pago</p>
            <div className="mt-1 flex items-center gap-1.5 rounded-md bg-white/15 px-1.5 py-0.5">
              <FileText size={12} />
              <span className="text-[9px]">comprobante.pdf</span>
            </div>
          </div>

          {/* Respuesta del agente con emoji */}
          <div className="max-w-[85%] rounded-lg rounded-tl-sm bg-white px-2 py-1.5 text-[10.5px] text-slate-700 shadow">
            <p className="leading-snug">
              ¡Recibido! 😊 Validamos tu pago y te confirmamos en breve.
            </p>
          </div>

          {/* Continuidad entre dispositivos */}
          <div className="flex items-center justify-center gap-1.5 rounded-full bg-slate-200/70 px-2.5 py-0.5 text-center text-[8px] font-medium text-slate-500">
            <RefreshCw size={9} className="shrink-0" />
            Continúa esta conversación desde cualquier dispositivo
          </div>
        </div>

        {/* Barra de entrada */}
        <div
          className={`flex items-center gap-2 border-t border-slate-200 bg-white px-2 ${isDesktop ? "py-1" : "py-2"}`}
        >
          <Smile size={15} className="text-slate-400" />
          <div className="flex-1 rounded-full bg-slate-100 px-2.5 py-1 text-[9px] text-slate-400">
            Escribe un mensaje...
          </div>
          <Paperclip size={14} className="text-slate-400" />
          <div className="wz-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
            <Send size={12} />
          </div>
        </div>
      </div>
    </div>
  );
}
