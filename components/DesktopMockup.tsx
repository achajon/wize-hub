import { ReactNode } from "react";

interface Props {
  children?: ReactNode;
  className?: string;
  url?: string;
  aspect?: string;
}

export default function DesktopMockup({
  children,
  className = "",
  url = "wizehub.com",
  aspect = "aspect-[4/5] sm:aspect-[4/3]",
}: Props) {
  return (
    <div className={`mx-auto w-full max-w-[640px] ${className}`}>
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/40">
        {/* Barra de título del navegador */}
        <div className="flex items-center gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 truncate rounded-md bg-slate-800 px-3 py-1 text-center text-[11px] text-slate-400">
            {url}
          </div>
        </div>

        {/* Contenido de la ventana (la página + el widget) */}
        <div className={`relative ${aspect} w-full bg-black`}>
          {children}
        </div>
      </div>
    </div>
  );
}
