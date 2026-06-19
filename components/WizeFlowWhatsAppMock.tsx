import { Bot, User, ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const chatSteps = [
  {
    role: "bot",
    message: "¡Hola! Soy el asistente de WizeHub. ¿En qué puedo ayudarte hoy?",
    time: "10:30",
  },
  {
    role: "user",
    message: "Quiero saber el estado de mi pedido #WZ-4821",
    time: "10:31",
  },
  {
    role: "bot",
    message:
      "Claro, tu pedido #WZ-4821 está en tránsito y llegará mañana antes de las 6 PM.",
    quickReplies: ["Rastrear envío", "Hablar con agente"],
    time: "10:31",
  },
];

const leadData = {
  name: "Laura Méndez",
  score: 87,
  tag: "Compra recurrente",
  product: "Plan Profesional",
};

export default function WizeFlowWhatsAppMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <FaWhatsapp size={13} className="shrink-0" color="#25D366" />
        <p className="wz-text-gradient text-[11px] font-bold">WizeFlow + WhatsApp</p>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[7px] font-medium text-indigo-400">
          <Sparkles size={8} />
          Bot activo
        </span>
      </div>

      {/* Lead qualification card */}
      <div className="border-b border-slate-800 px-3 py-1.5">
        <p className="flex items-center gap-1 text-[8px] font-semibold text-indigo-400 mb-1">
          <Sparkles size={9} />
          Lead calificado por IA
        </p>
        <div className="flex items-center gap-2 rounded-lg border border-emerald-800/50 bg-emerald-500/5 px-2 py-1">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 text-[8px] font-bold text-indigo-300">
            LM
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-[9px] font-semibold text-slate-100">{leadData.name}</p>
              <span className="rounded-full bg-emerald-500/15 px-1 py-[1px] text-[6px] font-medium text-emerald-400">
                Score {leadData.score}%
              </span>
            </div>
            <p className="text-[7px] text-slate-500">
              {leadData.tag} · {leadData.product}
            </p>
          </div>
          <ChevronRight size={12} className="shrink-0 text-slate-500" />
        </div>
      </div>

      {/* Chat conversation */}
      <div className="flex-1 px-3 pt-1.5 pb-1 overflow-hidden">
        <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-400 mb-1">
          <Bot size={9} className="text-cyan-400" />
          Conversación automatizada
        </p>
        <div className="space-y-1.5">
          {chatSteps.map((step, i) => (
            <div
              key={i}
              className={`flex ${step.role === "bot" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-2 py-1 ${
                  step.role === "bot"
                    ? "bg-slate-800 text-slate-200"
                    : "bg-indigo-600/20 text-slate-100"
                }`}
              >
                {step.role === "bot" && (
                  <p className="text-[6px] font-semibold text-cyan-400 mb-0.5">Bot WizeFlow</p>
                )}
                <p className="text-[8px] leading-relaxed">{step.message}</p>
                {step.quickReplies && (
                  <div className="flex gap-1 mt-1">
                    {step.quickReplies.map((qr) => (
                      <span
                        key={qr}
                        className="rounded-full border border-indigo-500/30 px-1.5 py-[1px] text-[6px] text-indigo-400"
                      >
                        {qr}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-right text-[6px] text-slate-600 mt-0.5">{step.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Escalation notice */}
        <div className="mt-2 rounded-lg border border-amber-800/50 bg-amber-500/5 px-2 py-1">
          <div className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-500/20">
              <User size={8} className="text-amber-400" />
            </span>
            <p className="text-[7px] font-medium text-amber-400">
              Escalado a agente humano
            </p>
          </div>
          <p className="text-[7px] text-slate-500 mt-0.5">
            Ana G. retomó la conversación en 3 segundos con historial completo
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-3 py-1 flex items-center justify-between">
        <span className="flex items-center gap-1 text-[7px] text-slate-500">
          <Bot size={8} />
          Entrenado con datos reales
        </span>
        <span className="flex items-center gap-1 text-[7px] font-medium text-indigo-400">
          Ver flujo completo <ArrowRight size={8} />
        </span>
      </div>
    </div>
  );
}
