import type { Metadata } from 'next'
import { ShoppingBag, Calendar, Newspaper, Users, CheckCircle, Shield } from 'lucide-react'
import { FaFacebookMessenger } from 'react-icons/fa'
import PageHero from '@/components/PageHero'
import FeatureRow from '@/components/FeatureRow'
import Card from '@/components/Card'
import SectionHead from '@/components/SectionHead'
import CtaBand from '@/components/CtaBand'
import ScrollReveal from '@/components/ScrollReveal'
import DesktopMockup from '@/components/DesktopMockup'

export const metadata: Metadata = {
  title: 'Canal de Facebook Messenger | WizeHub',
  description: 'Gestiona múltiples páginas de Facebook y agentes con respuestas rápidas y botones.',
}

export default function FacebookPage() {
  return (
    <>
      <PageHero
        kicker="CANAL DE FACEBOOK MESSENGER"
        title={<>Facebook <span className="wz-text-gradient">Multicanal</span></>}
        description="Conecta múltiples páginas, gestiona agentes, y usa respuestas rápidas y botones para conversaciones efectivas."
        primaryCta={{ label: 'Comenzar Gratis', href: '/contact' }}
        secondaryCta={{ label: 'Ver Demo', href: '#' }}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <ScrollReveal>
          <FeatureRow
            kicker="ESCALABILIDAD"
            title="Múltiples Páginas y Agentes"
            description="Conecta todas tus páginas de Facebook en una sola plataforma. Asigna agentes a cada página y controla permisos fácilmente."
            bullets={[
              'Conexión ilimitada de páginas',
              'Asignación flexible de agentes',
              'Permisos granulares por página'
            ]}
            ctaLabel="Conocer más"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/facebook/pages">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <FaFacebookMessenger size={15} className="text-blue-500" />
                      <span className="text-[10px] font-semibold text-slate-100">Páginas de Facebook</span>
                    </div>
                    <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[6px] font-medium text-wz-primary">
                      + Conectar página
                    </span>
                  </div>

                  {/* Connected pages */}
                  <div className="border-b border-slate-800 px-3 py-2">
                    <p className="text-[7px] font-semibold text-slate-400 mb-1.5">Tus páginas conectadas</p>

                    {[
                      { name: "WizeHub Oficial", category: "Tecnología", agents: 3, icon: "W", active: true },
                      { name: "WizeHub Ventas", category: "Comercial", agents: 2, icon: "V" },
                      { name: "WizeHub Soporte", category: "Atención al cliente", agents: 4, icon: "S" },
                    ].map((page) => (
                      <div key={page.name} className="flex items-center gap-2 border-b border-slate-800/50 py-1.5">
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[8px] font-bold ${page.active ? "bg-blue-500/20 text-blue-400" : "bg-slate-800 text-slate-500"}`}>
                          {page.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1">
                            <p className="truncate text-[8px] font-semibold text-slate-200">{page.name}</p>
                            {page.active && <CheckCircle size={8} className="shrink-0 text-emerald-400" />}
                          </div>
                          <p className="text-[6px] text-slate-500">{page.category}</p>
                        </div>
                        <span className="flex items-center gap-1 rounded-full bg-slate-800/80 px-1.5 py-0.5 text-[6px] text-slate-400">
                          <Users size={7} /> {page.agents}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Agent assignment */}
                  <div className="px-3 py-1.5">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[7px] font-semibold text-slate-400">
                        <Shield size={8} className="inline mr-1" />
                        Asignación de agentes
                      </p>
                      <span className="text-[6px] text-wz-primary font-medium">Gestionar</span>
                    </div>

                    {[
                      { agent: "Ana García", role: "Ventas", pages: ["WizeHub Ventas"], badge: "Admin" },
                      { agent: "Pedro López", role: "Soporte", pages: ["WizeHub Soporte", "WizeHub Oficial"], badge: "Editor" },
                      { agent: "María Torres", role: "Logística", pages: ["WizeHub Soporte"], badge: "Editor" },
                    ].map((a) => (
                      <div key={a.agent} className="flex items-center gap-2 border-b border-slate-800/40 py-1">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-[6px] font-bold text-indigo-300">
                          {a.agent.split(" ").map(w => w[0]).join("")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1">
                            <p className="text-[7px] font-semibold text-slate-200">{a.agent}</p>
                            <span className="rounded bg-wz-primary/10 px-1 text-[5px] text-wz-primary">{a.badge}</span>
                          </div>
                          <p className="text-[6px] text-slate-500">{a.pages.join(" · ")}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>

        <ScrollReveal>
          <FeatureRow
            kicker="VELOCIDAD"
            title="Botones y Respuestas Rápidas"
            description="Crea botones personalizados y respuestas rápidas para agilizar conversaciones. Los clientes ven opciones claras, tú ahorras tiempo."
            reverse
            bullets={[
              'Constructor visual de botones',
              'Respuestas predefinidas',
              'Menús interactivos'
            ]}
            ctaLabel="Explorar"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/facebook/respuestas">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Messenger header */}
                  <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
                    <FaFacebookMessenger size={14} className="text-blue-500" />
                    <span className="text-[9px] font-semibold text-slate-100">Laura Méndez</span>
                    <span className="ml-auto text-[6px] text-slate-500">En línea</span>
                  </div>

                  {/* Chat messages */}
                  <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-2">
                    {/* Customer message */}
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-2.5 py-1.5">
                        <p className="text-[7px] text-slate-300">¡Hola! ¿Cuál es el horario de atención?</p>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">10:32</p>
                      </div>
                    </div>

                    {/* Bot response with quick reply */}
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-blue-600/20 px-2.5 py-1.5">
                        <p className="text-[6px] font-semibold text-blue-400 mb-0.5">Bot WizeHub</p>
                        <p className="text-[7px] text-slate-300">¡Hola Laura! Estos son nuestros horarios:</p>
                        <div className="mt-1 space-y-0.5">
                          {[
                            { day: "Lun - Vie", hours: "9:00 - 18:00" },
                            { day: "Sábado", hours: "10:00 - 14:00" },
                            { day: "Domingo", hours: "Cerrado" },
                          ].map((h) => (
                            <div key={h.day} className="flex justify-between border-b border-slate-700/50 py-0.5 text-[6px]">
                              <span className="text-slate-300">{h.day}</span>
                              <span className="text-slate-400">{h.hours}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">10:32</p>
                      </div>
                    </div>

                    {/* Quick reply buttons */}
                    <div className="flex justify-start">
                      <div className="flex flex-wrap gap-1">
                        {["📞 Llamar ahora", "📍 Ubicación", "📧 Enviar email"].map((btn) => (
                          <span key={btn} className="rounded-full border border-blue-500/30 px-2 py-1 text-[6px] font-medium text-blue-400">
                            {btn}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* User picks one */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-wz-primary/20 px-2.5 py-1.5">
                        <p className="text-[7px] text-slate-200">📍 Ubicación</p>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">10:33</p>
                      </div>
                    </div>

                    {/* Agent predefined response */}
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-2.5 py-1.5">
                        <p className="text-[6px] font-semibold text-emerald-400 mb-0.5">Ana · Ventas</p>
                        <p className="text-[7px] text-slate-300">Claro, nuestra tienda está en la 5a Avenida, Zona 14. Te esperamos 🏪</p>
                        <p className="text-right text-[5px] text-slate-600 mt-0.5">10:33</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick response bar */}
                  <div className="border-t border-slate-800 px-3 py-1.5">
                    <p className="text-[6px] font-semibold text-slate-400 mb-1">Respuestas rápidas</p>
                    <div className="flex flex-wrap gap-1">
                      {["Horarios", "Dirección", "Precios", "Envíos", "Contactar agente"].map((r) => (
                        <span key={r} className="rounded-full bg-slate-800 px-2 py-1 text-[6px] text-slate-300">
                          {r}
                        </span>
                      ))}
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
            kicker="CASOS DE USO"
            title="Facebook para Todo tipo de Negocio"
            description="Desde retail hasta eventos."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <ScrollReveal>
              <Card
                icon={ShoppingBag}
                title="Retail"
                description="Consultas de productos, estado de pedidos, devoluciones. Todo en mensajes, sin transferencias."
                delay={0}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={Calendar}
                title="Eventos"
                description="Confirma asistencia, resuelve dudas sobre lugar y hora. Automatiza registro de participantes."
                delay={0.1}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={Newspaper}
                title="Medios"
                description="Recibe tips de tus seguidores, coordina entrevistas, publica noticias. Todo desde Messenger."
                delay={0.2}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Potencia tu Facebook"
        description="Conecta con clientes donde pasan su tiempo."
        primaryLabel="Crear Cuenta"
        primaryHref="/contact"
        secondaryLabel="Agendar Demo"
        secondaryHref="#"
      />
    </>
  )
}
