import { Paintbrush, Monitor, Sun, Moon, Globe, ArrowLeftRight, Code, Check } from "lucide-react"

const colorThemes = [
  { name: "Indigo", colors: "from-indigo-500 to-blue-500" },
  { name: "Esmeralda", colors: "from-emerald-500 to-teal-500" },
  { name: "Rosa", colors: "from-pink-500 to-rose-500" },
  { name: "Ámbar", colors: "from-amber-500 to-orange-500" },
]

const languages = ["Español", "English", "Português", "Français"]
const positions = [
  { label: "Abajo der.", icon: "↘" },
  { label: "Abajo izq.", icon: "↙" },
]
const formats = [
  { label: "Burbuja", active: true },
  { label: "Cuadro", active: false },
]

export default function LiveChatCustomMock() {
  return (
    <div className="flex h-full flex-col bg-black text-slate-300">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
        <Paintbrush size={13} className="text-indigo-400" />
        <p className="text-[11px] font-bold text-slate-100">Personalización Live Chat</p>
        <span className="ml-auto rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[7px] font-medium text-indigo-300">Snippet JS listo</span>
      </div>

      <div className="flex flex-1 gap-0">
        {/* Settings panel */}
        <div className="w-1/2 border-r border-slate-800 bg-slate-900 p-2.5 space-y-3">
          {/* Colors */}
          <div>
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <Paintbrush size={8} /> Tema de color
            </p>
            <div className="flex gap-1.5">
              {colorThemes.map((t) => (
                <div key={t.name} className="flex flex-col items-center gap-0.5">
                  <div className={`h-5 w-5 rounded-full bg-gradient-to-br ${t.colors} ring-1 ring-slate-600 ring-offset-1 ring-offset-slate-900`} />
                  <span className="text-[6px] text-slate-500">{t.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mode */}
          <div>
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <Sun size={8} /> Modo
            </p>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2 py-1">
                <Sun size={8} className="text-amber-400" />
                <span className="text-[8px] font-medium text-indigo-300">Claro</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-slate-700 px-2 py-1">
                <Moon size={8} className="text-slate-500" />
                <span className="text-[8px] text-slate-500">Oscuro</span>
              </div>
            </div>
          </div>

          {/* Position */}
          <div>
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <ArrowLeftRight size={8} /> Posición
            </p>
            <div className="flex gap-2">
              {positions.map((p) => (
                <div key={p.label} className="flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2 py-1">
                  <span className="text-[9px] text-slate-300">{p.icon}</span>
                  <span className="text-[8px] font-medium text-indigo-300">{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <Globe size={8} /> Idioma
            </p>
            <div className="flex flex-wrap gap-1">
              {languages.map((lang) => (
                <span key={lang} className={`rounded-md border px-1.5 py-0.5 text-[7px] ${lang === "Español" ? "border-indigo-500/30 bg-indigo-500/10 font-medium text-indigo-300" : "border-slate-700 text-slate-500"}`}>
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Format */}
          <div>
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <Monitor size={8} /> Formato
            </p>
            <div className="flex gap-2">
              {formats.map((f) => (
                <div key={f.label} className={`flex items-center gap-1 rounded-lg border px-2 py-1 ${f.active ? "border-indigo-500/30 bg-indigo-500/10" : "border-slate-700"}`}>
                  <span className={`text-[8px] ${f.active ? "font-medium text-indigo-300" : "text-slate-500"}`}>{f.label}</span>
                  {f.active && <Check size={7} className="text-indigo-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* JS Snippet */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-2">
            <p className="flex items-center gap-1 text-[8px] font-semibold text-slate-500 mb-1">
              <Code size={8} /> Snippet JS
            </p>
            <code className="block rounded bg-slate-950 px-2 py-1.5 text-[6px] leading-relaxed text-green-300 font-mono">
              {`&lt;script src="//wz.app/chat.js" data-id="abc123"&gt;&lt;/script&gt;`}
            </code>
          </div>
        </div>

        {/* Preview area */}
        <div className="flex w-1/2 flex-col bg-black p-2.5">
          <p className="text-[7px] font-semibold text-slate-600 uppercase tracking-wide mb-2">Vista previa</p>

          {/* Mini website preview */}
          <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-2 py-1.5">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-indigo-400" />
                <span className="text-[6px] font-bold text-slate-400">mitienda.com</span>
              </div>
              <div className="flex gap-1">
                <div className="h-1 w-3 rounded-full bg-slate-700" />
                <div className="h-1 w-3 rounded-full bg-slate-700" />
              </div>
            </div>

            {/* Page content - loaded */}
            <div className="p-2 space-y-1.5">
              <div className="wz-gradient rounded-lg px-2 py-2 text-white">
                <p className="text-[7px] font-bold">Envíos gratis 🚚</p>
                <p className="text-[5px] text-white/70">En compras mayores a Q200</p>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="rounded-lg border border-slate-800 p-1.5">
                  <div className="mb-1 flex h-7 items-center justify-center rounded bg-indigo-900/30 text-[9px]">🎧</div>
                  <p className="truncate text-[6px] font-semibold text-slate-300">Audífonos BT</p>
                  <p className="text-[6px] font-bold text-indigo-400">Q249</p>
                </div>
                <div className="rounded-lg border border-slate-800 p-1.5">
                  <div className="mb-1 flex h-7 items-center justify-center rounded bg-indigo-900/30 text-[9px]">⌚</div>
                  <p className="truncate text-[6px] font-semibold text-slate-300">Reloj deportivo</p>
                  <p className="text-[6px] font-bold text-indigo-400">Q399</p>
                </div>
                <div className="rounded-lg border border-slate-800 p-1.5">
                  <div className="mb-1 flex h-7 items-center justify-center rounded bg-indigo-900/30 text-[9px]">👟</div>
                  <p className="truncate text-[6px] font-semibold text-slate-300">Tenis urbanos</p>
                  <p className="text-[6px] font-bold text-indigo-400">Q329</p>
                </div>
                <div className="rounded-lg border border-slate-800 p-1.5">
                  <div className="mb-1 flex h-7 items-center justify-center rounded bg-indigo-900/30 text-[9px]">🕶️</div>
                  <p className="truncate text-[6px] font-semibold text-slate-300">Lentes de sol</p>
                  <p className="text-[6px] font-bold text-indigo-400">Q149</p>
                </div>
              </div>
            </div>

            {/* Chat widget bubble */}
            <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1.5 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 px-2.5 py-1.5 shadow-lg shadow-black/40">
              <span className="text-[8px] font-medium text-white">Chat</span>
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-white/20 text-[6px] text-white">1</span>
            </div>
          </div>

          {/* Multiple style indicators */}
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-1.5 py-0.5 text-[5px] text-white shadow-lg shadow-black/30">Rosa</span>
            <span className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-1.5 py-0.5 text-[5px] text-white shadow-lg shadow-black/30">Esmeralda</span>
            <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-1.5 py-0.5 text-[5px] text-white shadow-lg shadow-black/30">Ámbar</span>
          </div>
        </div>
      </div>
    </div>
  )
}
