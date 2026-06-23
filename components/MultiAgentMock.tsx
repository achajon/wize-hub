import { FaWhatsapp } from "react-icons/fa";
import {
  Users,
  MessageCircle,
  Clock,
  ArrowRight,
  Circle,
} from "lucide-react";

const agents = [
  {
    name: "Ana García",
    role: "Ventas",
    avatar: "AG",
    active: true,
    conversations: 3,
    status: "En línea",
  },
  {
    name: "Pedro López",
    role: "Soporte",
    avatar: "PL",
    active: true,
    conversations: 2,
    status: "En línea",
  },
  {
    name: "María Torres",
    role: "Logística",
    avatar: "MT",
    active: true,
    conversations: 1,
    status: "Ocupado",
  },
  {
    name: "Carlos Ruiz",
    role: "Ventas",
    avatar: "CR",
    active: false,
    conversations: 0,
    status: "Ausente",
  },
  {
    name: "Bot AI",
    role: "Automático",
    avatar: "🤖",
    active: true,
    conversations: 99,
    status: "En línea",
    isBot: true,
  },
];

const queue = [
  { client: "Laura Méndez", area: "Ventas", time: "2 min", priority: "Alta", assignedTo: agents[0] },
  { client: "Ricardo Paz", area: "Soporte", time: "5 min", priority: "Media", assignedTo: agents[1] },
  { client: "Sofía Vega", area: "Logística", time: "8 min", priority: "Media", assignedTo: agents[4] },
];

export default function MultiAgentMock() {
  return (
    <div className="flex h-full flex-col bg-wz-bg text-slate-200">
      {/* Top gradient bar */}
      <div className="wz-gradient h-1 w-full shrink-0" />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <FaWhatsapp size={13} className="shrink-0" color="#25D366" />
        <p className="wz-text-gradient text-[11px] font-bold">Distribución Multiagente</p>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[7px] font-medium text-indigo-400">
          <Users size={9} />
          {agents.filter((a) => !a.isBot).length} agentes
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800 px-3 py-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-emerald-400">12</p>
          <p className="text-[7px] text-slate-500">Activas</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-cyan-400">8</p>
          <p className="text-[7px] text-slate-500">Resueltas hoy</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-2 py-1.5 text-center">
          <p className="text-[15px] font-bold text-amber-400">3</p>
          <p className="text-[7px] text-slate-500">En espera</p>
        </div>
      </div>

      {/* Agents section */}
      <div className="border-b border-slate-800 px-3 pt-1.5 pb-1">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200 mb-1">
          <Users size={10} className="text-indigo-400" />
          Agentes disponibles
        </p>
        <div className="grid grid-cols-2 gap-1">
          {agents.filter((a) => !a.isBot).map((a) => (
            <div
              key={a.name}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-2 py-1"
            >
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                  a.active
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {a.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <p
                    className={`truncate text-[8px] font-semibold ${
                      a.active ? "text-slate-200" : "text-slate-500"
                    }`}
                  >
                    {a.name}
                  </p>
                  {a.active && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  )}
                </div>
                <p className="truncate text-[7px] text-slate-500">
                  {a.role} · {a.conversations} chats
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assignment queue */}
      <div className="flex-1 px-3 pt-1.5 pb-2">
        <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-200 mb-1">
          <Clock size={10} className="text-amber-400" />
          Cola de asignación automática
        </p>
        <div className="space-y-0.5">
          {queue.map((q) => (
            <div
              key={q.client}
              className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1"
            >
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                  q.priority === "Alta"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {q.client.split(" ").map((w) => w[0]).join("")}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <p className="truncate text-[8px] font-semibold text-slate-200">
                    {q.client}
                  </p>
                  {q.priority === "Alta" && (
                    <span className="rounded-full bg-amber-500/15 px-1 py-0.5 text-[6px] font-medium text-amber-400">
                      Alta
                    </span>
                  )}
                </div>
                <p className="truncate text-[7px] text-slate-500">
                  <Circle size={5} className="mr-0.5 inline fill-slate-500" />
                  {q.area} · Espera {q.time}
                </p>
                {q.assignedTo.isBot ? (
                  <p className="truncate text-[6px] text-emerald-400">
                    Asignado a bot{" "}
                    <span className="rounded-full bg-emerald-500/15 px-1 py-0.5 text-[6px] font-medium text-emerald-400">
                      Automático
                    </span>
                  </p>
                ) : (
                  <p className="truncate text-[6px] text-indigo-400">
                    Asignado a {q.assignedTo.name}{" "}
                    <span className="rounded-full bg-indigo-500/15 px-1 py-0.5 text-[6px] font-medium text-indigo-400">
                      {q.assignedTo.role}
                    </span>
                  </p>
                )}
              </div>
              <ArrowRight size={10} className="shrink-0 text-indigo-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-3 py-1 flex items-center justify-between">
        <span className="flex items-center gap-1 text-[7px] text-slate-500">
          <MessageCircle size={8} />
          Round-robin · Por área · Por cliente
        </span>
        <span className="flex items-center gap-1 text-[7px] font-medium text-indigo-400">
          Ver todas <ArrowRight size={8} />
        </span>
      </div>
    </div>
  );
}
