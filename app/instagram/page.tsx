import type { Metadata } from 'next'
import { Zap, User, BarChart3, Heart, MessageCircle, AtSign, Send } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import PageHero from '@/components/PageHero'
import FeatureRow from '@/components/FeatureRow'
import Card from '@/components/Card'
import SectionHead from '@/components/SectionHead'
import CtaBand from '@/components/CtaBand'
import ScrollReveal from '@/components/ScrollReveal'
import DesktopMockup from '@/components/DesktopMockup'

export const metadata: Metadata = {
  title: 'Canal de Instagram | WizeHub',
  description: 'Gestiona DMs, menciones y comentarios en Instagram desde una plataforma unificada.',
}

export default function InstagramPage() {
  return (
    <>
      <PageHero
        kicker="CANAL DE INSTAGRAM"
        title={<>Instagram <span className="wz-text-gradient">Simplificado</span></>}
        description="DMs, menciones y comentarios en un solo lugar. Crece tu comunidad sin perder mensajes."
        primaryCta={{ label: 'Comenzar Gratis', href: '/contact' }}
        secondaryCta={{ label: 'Ver Demo', href: '#' }}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <ScrollReveal>
          <FeatureRow
            kicker="MENSAJERÍA"
            title="DMs y Menciones"
            description="Responde a todos tus mensajes directos y menciones desde un solo dashboard. No pierdas clientes por retrasos en Instagram."
            bullets={[
              'Unificación de DMs privados',
              'Detección automática de menciones',
              'Historial de conversaciones'
            ]}
            ctaLabel="Conocer más"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/instagram">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Instagram header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <FaInstagram size={16} className="text-pink-500" />
                      <span className="text-[10px] font-semibold text-slate-100">Instagram</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[6px] font-medium text-wz-primary">
                        <AtSign size={7} className="inline mr-0.5" />3
                      </span>
                      <Heart size={12} className="text-slate-500" />
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-slate-800 text-[8px]">
                    <button className="flex-1 border-b-2 border-wz-primary py-1.5 text-center text-[7px] font-semibold text-slate-200">DMs</button>
                    <button className="flex-1 py-1.5 text-center text-[7px] font-medium text-slate-500">Menciones</button>
                    <button className="flex-1 py-1.5 text-center text-[7px] font-medium text-slate-500">Comentarios</button>
                  </div>

                  {/* DM list */}
                  <div className="flex-1 overflow-y-auto">
                    {[
                      { name: "Laura Méndez", msg: "¿Ya llegó mi pedido?", time: "2m", active: true, badge: 2 },
                      { name: "Carlos Ruiz", msg: "Gracias por la atención 🙌", time: "15m" },
                      { name: "Ana Morales", msg: "Hola, ¿tienen envíos a Xela?", time: "1h", badge: 1 },
                    ].map((dm) => (
                      <div key={dm.name} className={`flex items-center gap-2 border-b border-slate-800/60 px-3 py-2 ${dm.active ? "bg-wz-primary/5" : ""}`}>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full wz-gradient text-[8px] font-bold text-white">
                          {dm.name.split(" ").map(w => w[0]).join("")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="truncate text-[9px] font-semibold text-slate-200">{dm.name}</p>
                            <p className="shrink-0 text-[6px] text-slate-500">{dm.time}</p>
                          </div>
                          <p className="truncate text-[7px] text-slate-400">{dm.msg}</p>
                        </div>
                        {dm.badge && (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-wz-primary text-[6px] font-bold text-white">{dm.badge}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Mention alert */}
                  <div className="mx-2 mb-1 mt-1 rounded-lg border border-wz-primary/30 bg-wz-primary/10 px-2 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <AtSign size={10} className="text-wz-primary" />
                      <p className="text-[7px] font-medium text-wz-primary">@wizehub te mencionó en una historia</p>
                    </div>
                    <p className="mt-0.5 text-[6px] text-slate-400">"¡Me encantó su servicio! 🤩"</p>
                  </div>

                  {/* Bottom bar */}
                  <div className="flex items-center gap-2 border-t border-slate-800 px-3 py-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[7px] text-slate-400">📷</span>
                    <div className="flex-1 rounded-full bg-slate-800/60 px-3 py-1.5 text-[7px] text-slate-500">Responde rápido desde aquí...</div>
                    <Send size={12} className="shrink-0 text-wz-primary" />
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>

        <ScrollReveal>
          <FeatureRow
            kicker="COMUNIDAD"
            title="Comentarios y Respuestas"
            description="Gestiona comentarios en tus posts. Responde, marca favoritos y moderá conversaciones. Mantén tu comunidad activa."
            reverse
            bullets={[
              'Notificaciones de nuevos comentarios',
              'Respuestas directas a comentarios',
              'Moderación inteligente'
            ]}
            ctaLabel="Explorar"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/instagram/comunidad">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-[8px]">📱</span>
                      <span className="text-[9px] font-semibold text-slate-100">Comunidad</span>
                    </div>
                    <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[6px] font-medium text-wz-primary">
                      +3 nuevos
                    </span>
                  </div>

                  {/* Post card */}
                  <div className="border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-700 text-[6px] font-bold text-slate-300">WZ</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[8px] font-semibold text-slate-200">wizehub</p>
                        <p className="text-[6px] text-slate-500">Hace 2 horas</p>
                      </div>
                    </div>
                    <p className="text-[8px] text-slate-300 leading-relaxed">
                      ¡Nuevo update disponible! Ahora puedes conectar todos tus canales en un solo lugar. 🚀
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 text-[7px] text-slate-500">
                      <span>❤️ 24</span>
                      <span className="text-wz-primary font-medium">💬 7</span>
                      <span>↗️ 12</span>
                    </div>
                  </div>

                  {/* Comments section */}
                  <div className="border-b border-slate-800 px-3 py-1.5">
                    <p className="text-[7px] font-semibold text-slate-400 mb-1">Comentarios recientes</p>

                    {[
                      { name: "Laura G.", text: "¿Cuándo estará disponible para Instagram?", time: "15m", hearts: 3, pinned: true },
                      { name: "Carlos R.", text: "Ya lo estoy probando, excelente trabajo 👏", time: "32m", hearts: 5 },
                      { name: "María T.", text: "Hola, ¿sirve también para Facebook?", time: "1h", hearts: 1 },
                    ].map((c) => (
                      <div key={c.name} className="flex items-start gap-1.5 border-b border-slate-800/50 py-1">
                        {c.pinned && (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[7px] text-wz-primary">📌</span>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1">
                            <p className="text-[7px] font-semibold text-slate-200">{c.name}</p>
                            <span className="text-[5px] text-slate-600">{c.time}</span>
                          </div>
                          <p className="text-[7px] text-slate-400">{c.text}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[6px] text-slate-500">❤️ {c.hearts}</span>
                            <span className="text-[6px] text-wz-primary font-medium">Responder</span>
                            {c.pinned && (
                              <span className="rounded bg-wz-primary/10 px-1 text-[5px] text-wz-primary">Fijado</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Reply input */}
                  <div className="mt-auto flex items-center gap-2 border-t border-slate-800 px-3 py-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-wz-primary text-[6px] font-bold text-white">W</span>
                    <div className="flex-1 rounded-full bg-slate-800/60 px-3 py-1.5 text-[7px] text-slate-500">Responde como wizehub...</div>
                    <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[6px] font-medium text-wz-primary">Publicar</span>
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
            kicker="CARACTERÍSTICAS"
            title="Potencia tu Presencia en Instagram"
            description="Herramientas para crecer y conectar."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <ScrollReveal>
              <Card
                icon={Zap}
                title="Auto-respuestas"
                description="Responde automáticamente preguntas frecuentes. Ofrece información de contacto o ubicación al instante."
                delay={0}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={User}
                title="Captura de Leads"
                description="Convierte visitantes en contactos. Recopila emails y teléfonos desde Instagram sin salir de WizeHub."
                delay={0.1}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={BarChart3}
                title="Métricas"
                description="Mide tiempo de respuesta, volumen de mensajes y engagement. Optimiza tu estrategia con datos reales."
                delay={0.2}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Crece tu Comunidad en Instagram"
        description="Conecta con tus clientes donde están."
        primaryLabel="Crear Cuenta"
        primaryHref="/contact"
        secondaryLabel="Agendar Demo"
        secondaryHref="#"
      />
    </>
  )
}
