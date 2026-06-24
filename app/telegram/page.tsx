import type { Metadata } from 'next'
import { Mail, Users, TrendingUp, CheckCircle, Bell, UserCircle, Lock, History, Send } from 'lucide-react'
import { FaTelegram } from 'react-icons/fa'
import PageHero from '@/components/PageHero'
import FeatureRow from '@/components/FeatureRow'
import Card from '@/components/Card'
import SectionHead from '@/components/SectionHead'
import CtaBand from '@/components/CtaBand'
import ScrollReveal from '@/components/ScrollReveal'
import DesktopMockup from '@/components/DesktopMockup'

export const metadata: Metadata = {
  title: 'Canal de Telegram | WizeHub',
  description: 'Notificaciones, recordatorios y conversaciones bidireccionales vía Telegram integradas en WizeHub.',
}

export default function TelegramPage() {
  return (
    <>
      <PageHero
        kicker="CANAL DE TELEGRAM"
        title={<>Telegram <span className="wz-text-gradient">Bidireccional</span></>}
        description="Notificaciones, recordatorios y conversaciones de dos vías. Llega a todos tus clientes al instante."
        primaryCta={{ label: 'Comenzar Gratis', href: '/contact' }}
        secondaryCta={{ label: 'Ver Demo', href: '#' }}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <ScrollReveal>
          <FeatureRow
            kicker="NOTIFICACIONES"
            title="Alertas y Recordatorios"
            description="Envía recordatorios de citas, estado de pedidos, códigos de acceso. Asegúrate de que tu mensaje llegue."
            bullets={[
              'Entrega garantizada en segundos',
              'Confirmación de lectura',
              'Programación por fecha/hora'
            ]}
            ctaLabel="Conocer más"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/telegram/notificaciones">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <FaTelegram size={15} className="text-sky-400" />
                      <span className="text-[10px] font-semibold text-slate-100">Telegram</span>
                    </div>
                    <Bell size={11} className="text-slate-500" />
                  </div>

                  {/* Chat messages */}
                  <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-2">
                    {/* Appointment reminder */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-800 px-2.5 py-1.5">
                        <p className="text-[6px] font-semibold text-sky-400 mb-0.5">WizeHub Notificaciones</p>
                        <p className="text-[7px] text-slate-300 leading-relaxed">
                          📅 <span className="font-semibold text-slate-100">Recordatorio de cita</span>
                        </p>
                        <p className="text-[7px] text-slate-400 mt-0.5">
                          Hola Laura, tu cita es <span className="font-semibold text-slate-200">mañana a las 15:00h</span> en Calle Principal 123.
                        </p>
                        <div className="mt-1.5 flex gap-1">
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[6px] font-medium text-emerald-400">✅ CONFIRMAR</span>
                          <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[6px] font-medium text-red-400">❌ CANCELAR</span>
                        </div>
                        <p className="text-right text-[5px] text-slate-600 mt-1">Ayer 08:00</p>
                      </div>
                    </div>

                    {/* User confirms */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-wz-primary/20 px-2.5 py-1.5">
                        <p className="text-[7px] text-slate-200">✅ CONFIRMAR</p>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">Ayer 08:05</p>
                      </div>
                    </div>

                    {/* Confirmation response */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-800 px-2.5 py-1.5">
                        <p className="text-[7px] text-slate-300">
                          <CheckCircle size={8} className="inline mr-0.5 text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Cita confirmada</span>
                        </p>
                        <p className="text-[7px] text-slate-400 mt-0.5">
                          ¡Gracias, Laura! Te esperamos mañana a las 15:00h. Recibirás un recordatorio 1 hora antes.
                        </p>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">Ayer 08:05</p>
                      </div>
                    </div>

                    {/* Order status update */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-800 px-2.5 py-1.5">
                        <p className="text-[6px] font-semibold text-sky-400 mb-0.5">WizeHub Notificaciones</p>
                        <p className="text-[7px] text-slate-300 leading-relaxed">
                          📦 <span className="font-semibold text-slate-100">Estado de tu pedido #WZ-4821</span>
                        </p>
                        <p className="text-[7px] text-slate-400 mt-0.5">
                          Tu pedido está en <span className="font-semibold text-amber-400">tránsito</span> y llegará mañana antes de las 18:00h.
                        </p>
                        <p className="text-right text-[5px] text-slate-600 mt-1">Hoy 10:30</p>
                      </div>
                    </div>
                  </div>

                  {/* Scheduler bar */}
                  <div className="border-t border-slate-800 px-3 py-1.5">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[6px] font-semibold text-slate-400">Programar notificación</p>
                      <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[5px] font-medium text-wz-primary">+ Nueva</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {["Recordatorio cita", "Estado pedido", "Código acceso", "Promoción"].map((n) => (
                        <span key={n} className="rounded-full bg-slate-800 px-2 py-0.5 text-[6px] text-slate-300">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>

        <ScrollReveal>
          <FeatureRow
            kicker="CONVERSACIÓN"
            title="Telegram Bidireccional"
            description="Tus clientes responden directamente en Telegram. Los mensajes llegan a WizeHub como cualquier otro canal. Una conversación real."
            reverse
            bullets={[
              'Respuestas entrantes en tiempo real',
              'Historial unificado con otros canales',
              'Automatización por palabras clave'
            ]}
            ctaLabel="Explorar"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/telegram">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  <div className="wz-gradient h-1 w-full shrink-0" />
                  <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_1.6fr_1.15fr]">
                    {/* Left: inbox */}
                    <div className="flex flex-col border-r border-slate-800">
                      <div className="flex items-center justify-between border-b border-slate-800 px-2.5 py-2">
                        <p className="wz-text-gradient text-[11px] font-bold">Bandeja</p>
                        <span className="rounded-full bg-sky-500/15 px-1.5 py-0.5 text-[6px] font-medium text-sky-400">
                          <FaTelegram size={8} className="inline mr-0.5" /> Telegram
                        </span>
                      </div>
                      <div className="flex-1 overflow-y-auto">
                        {[
                          { initials: "LM", name: "Laura Méndez", preview: "CONFIRMAR", time: "2m", active: true },
                          { initials: "RP", name: "Ricardo Paz", preview: "¿Ya está listo mi pedido?", time: "8m", active: false },
                          { initials: "SV", name: "Sofía Vega", preview: "Gracias por la info 🙌", time: "15m", active: false },
                        ].map((c) => (
                          <div key={c.name} className={`flex items-start gap-1.5 border-b border-slate-800/70 px-2.5 py-2 ${c.active ? "border-l-2 border-l-sky-400 bg-sky-500/10" : "border-l-2 border-l-transparent"}`}>
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[9px] font-bold text-sky-300">{c.initials}</div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <p className="truncate text-[10px] font-semibold text-slate-200">{c.name}</p>
                                <span className="shrink-0 text-[8px] text-slate-500">{c.time}</span>
                              </div>
                              <p className="truncate text-[9px] text-slate-400">{c.preview}</p>
                              <span className="flex items-center gap-1 text-[8px] font-medium text-sky-400">
                                <FaTelegram size={9} /> Telegram
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Center: chat */}
                    <div className="flex flex-col border-r border-slate-800">
                      <div className="border-b border-slate-800 px-3 py-2">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-100">
                          <FaTelegram size={11} className="shrink-0 text-sky-400" />
                          Laura Méndez
                        </p>
                        <p className="text-[9px] text-slate-500">Telegram · en línea</p>
                      </div>
                      <div className="flex-1 space-y-2 bg-wz-bg2 px-3 py-2.5">
                        <div className="max-w-[80%] rounded-lg rounded-tl-sm bg-slate-800 px-2 py-1.5 text-[10px] leading-snug text-slate-200 shadow-sm">
                          📅 Recordatorio: tu cita es mañana a las 15:00h en Calle Principal 123
                        </div>
                        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-sky-600 px-2 py-1.5 text-[10px] leading-snug text-white shadow-sm">
                          CONFIRMAR
                        </div>
                        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-sky-600 px-2 py-1.5 text-[10px] leading-snug text-white shadow-sm">
                          ¿Puedo llevar a alguien?
                        </div>
                        <div className="max-w-[80%] rounded-lg rounded-tl-sm bg-slate-800 px-2 py-1.5 text-[10px] leading-snug text-slate-200 shadow-sm">
                          Claro, sin problema. Confirma nombre del acompañante para registrarlo.
                        </div>
                      </div>
                      <div className="flex items-center gap-2 border-t border-slate-800 px-2.5 py-2">
                        <div className="flex-1 rounded-full bg-slate-800 px-2.5 py-1 text-[9px] text-slate-500">Responder...</div>
                        <div className="wz-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                          <Send size={12} />
                        </div>
                      </div>
                    </div>

                    {/* Right: details */}
                    <div className="flex flex-col space-y-2.5 overflow-y-auto bg-wz-bg px-2.5 py-2.5 border-t lg:border-t-0 lg:border-l border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[10px] font-bold text-sky-300">LM</div>
                        <div className="min-w-0">
                          <p className="truncate text-[10px] font-semibold text-slate-100">Laura Méndez</p>
                          <p className="truncate text-[8px] text-slate-500">laura@correo.com</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        <span className="flex items-center gap-1 rounded-full bg-indigo-500/15 px-1.5 py-0.5 text-[8px] font-medium text-indigo-300">
                          <Users size={9} /> Ventas
                        </span>
                        <span className="flex items-center gap-1 rounded-full bg-sky-500/15 px-1.5 py-0.5 text-[8px] font-medium text-sky-400">
                          <UserCircle size={9} /> Ana G.
                        </span>
                      </div>

                      <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-2">
                        <p className="mb-0.5 flex items-center gap-1 text-[8px] font-semibold text-sky-400">
                          <Lock size={9} /> Nota privada
                        </p>
                        <p className="text-[9px] leading-snug text-slate-300">
                          <span className="font-semibold text-indigo-300">@Ana</span> confirmar si el acompañante necesita registro adicional.
                        </p>
                      </div>

                      <div className="rounded-lg border border-slate-800 p-2">
                        <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-slate-200">
                          <History size={10} className="text-slate-500" /> Historial
                        </p>
                        <div className="flex items-center justify-between text-[9px] text-slate-500">
                          <span>Cliente desde</span>
                          <span className="font-medium text-slate-300">Enero 2024</span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between text-[9px] text-slate-500">
                          <span>Conversaciones</span>
                          <span className="font-medium text-slate-300">8</span>
                        </div>
                        <div className="mt-1.5 flex gap-1">
                          <span className="rounded-full bg-sky-500/15 px-1.5 py-0.5 text-[8px] font-medium text-sky-400">Telegram</span>
                          <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-medium text-emerald-400">Confirmado</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-wz-bg2">
        <div className="max-w-6xl mx-auto">
          <SectionHead
            kicker="ALCANCE"
            title="Telegram Llega a Todos"
            description="El canal más directo con tus clientes."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <ScrollReveal>
              <Card
                icon={Mail}
                title="Entrega 99.9%"
                description="Telegram es el canal más confiable. Tus mensajes llegan incluso en redes lentas."
                delay={0}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={Users}
                title="Seguro y Privado"
                description="Cifrado de extremo a extremo. Tus clientes pueden chatear con total privacidad y confianza."
                delay={0.1}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={TrendingUp}
                title="Alto Engagement"
                description="Telegram tiene tasa de apertura del 98%. El canal perfecto para urgencias y confirmaciones."
                delay={0.2}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Conecta vía Telegram"
        description="El canal más directo y confiable."
        primaryLabel="Crear Cuenta"
        primaryHref="/contact"
        secondaryLabel="Agendar Demo"
        secondaryHref="#"
      />
    </>
  )
}