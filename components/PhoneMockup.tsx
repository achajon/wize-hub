import { ReactNode } from "react";
import { SignalHigh, Wifi, BatteryFull } from "lucide-react";

interface Props {
  children?: ReactNode;
  className?: string;
}

export default function PhoneMockup({ children, className = "" }: Props) {
  return (
    <div
      className={`relative mx-auto w-[280px] sm:w-[320px] aspect-[390/740] ${className}`}
    >
      {/* Bisel / cuerpo del teléfono */}
      <div className="absolute inset-0 rounded-[2.75rem] bg-black p-2.5 shadow-2xl shadow-black/40 ring-1 ring-black/50">
        {/* Pantalla */}
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-wz-bg">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-black" />

          {/* Barra de estado */}
          <div className="relative z-10 flex items-center justify-between px-7 pt-3.5 text-[13px] font-semibold text-white">
            <span>11:56</span>
            <div className="flex items-center gap-1.5">
              <SignalHigh size={15} strokeWidth={2.2} />
              <Wifi size={15} strokeWidth={2.2} />
              <BatteryFull size={17} strokeWidth={2} />
            </div>
          </div>

          {/* Contenido scrollable de la app */}
          <div className="relative z-10 h-[calc(100%-2.25rem)] overflow-hidden">
            {children}
          </div>

          {/* Home indicator (barra de gestos) */}
          <div className="absolute bottom-2 left-1/2 z-20 h-1.5 w-32 -translate-x-1/2 rounded-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}
