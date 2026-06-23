import type { Metadata } from 'next'
import { Smartphone, Globe, Link, Key, Copy, CheckCircle, FileText, ImageIcon, Headphones, Download } from 'lucide-react'
import PageHero from '@/components/PageHero'
import FeatureRow from '@/components/FeatureRow'
import Card from '@/components/Card'
import SectionHead from '@/components/SectionHead'
import CtaBand from '@/components/CtaBand'
import ScrollReveal from '@/components/ScrollReveal'
import DesktopMockup from '@/components/DesktopMockup'

export const metadata: Metadata = {
  title: 'API de Canales | WizeHub',
  description: 'Crea tus propios canales con nuestra API simple, documentada y poderosa.',
}

export default function ApiChannelsPage() {
  return (
    <>
      <PageHero
        kicker="API DE CANALES"
        title={<>API <span className="wz-text-gradient">Simple y Poderosa</span></>}
        description="Conecta cualquier canal con una API REST documentada. Webhooks, archivos, rate limits generosos."
        primaryCta={{ label: 'Ver Documentación', href: '#' }}
        secondaryCta={{ label: 'Solicitar Acceso', href: '/contact' }}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <ScrollReveal>
          <FeatureRow
            kicker="DESARROLLO"
            title="Endpoints REST"
            description="API RESTful limpia y bien documentada. Crea, actualiza y consulta mensajes, contactos y más. Autenticación con JWT."
            bullets={[
              'Endpoints para mensajes, contactos y conversaciones',
              'Autenticación JWT segura',
              'Ejemplos en Python, JavaScript, cURL'
            ]}
            ctaLabel="Leer Docs"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="docs.wizehub.com/api/v1">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-wz-primary/20 text-[8px] font-bold text-wz-primary">W</span>
                      <span className="text-[9px] font-semibold text-slate-100">API Reference</span>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[6px] font-medium text-emerald-400">v1.2.0</span>
                  </div>

                  {/* Sidebar + content */}
                  <div className="flex flex-1">
                    {/* Sidebar */}
                    <div className="w-[100px] shrink-0 border-r border-slate-800 px-2 py-1.5 space-y-0.5">
                      {["Intro", "Auth", "Mensajes", "Contactos", "Webhooks"].map((s) => (
                        <p key={s} className={`truncate text-[7px] ${s === "Mensajes" ? "font-semibold text-wz-primary" : "text-slate-500"}`}>
                          {s}
                        </p>
                      ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 px-3 py-1.5 space-y-1.5">
                      {/* Endpoint */}
                      <div className="rounded-lg bg-slate-900 px-2.5 py-1.5">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-emerald-500/15 px-1 py-[1px] text-[7px] font-bold text-emerald-400">POST</span>
                          <span className="text-[8px] font-mono text-slate-200">/api/v1/messages</span>
                        </div>
                      </div>

                      {/* Auth tag */}
                      <div className="flex items-center gap-1 rounded-lg border border-slate-800 px-2.5 py-1">
                        <Key size={9} className="text-amber-400" />
                        <span className="text-[7px] text-slate-400">Autenticación:</span>
                        <span className="text-[7px] font-semibold text-amber-400">Bearer JWT</span>
                        <Copy size={7} className="ml-auto text-slate-600" />
                      </div>

                      {/* Request body */}
                      <div className="rounded-lg bg-slate-900 px-2.5 py-1.5">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-[7px] font-semibold text-slate-400">Request body</p>
                          <Copy size={7} className="text-slate-600" />
                        </div>
                        <pre className="text-[6px] text-slate-300 font-mono leading-relaxed">
{`{
  "channel": "whatsapp",
  "to": "+50212345678",
  "text": "¡Hola! Tu pedido ya está listo 🚚",
  "priority": "high"
}`}</pre>
                      </div>

                      {/* Response */}
                      <div className="rounded-lg bg-slate-900 px-2.5 py-1.5">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-[7px] font-semibold text-slate-400">Response</p>
                          <span className="text-emerald-400 font-bold text-[6px]">200 OK</span>
                        </div>
                        <pre className="text-[6px] text-slate-300 font-mono leading-relaxed">
{`{
  "id": "msg_8f2a1b",
  "status": "sent",
  "timestamp": "2026-06-23T10:30:00Z"
}`}</pre>
                      </div>

                      {/* Code examples */}
                      <div className="flex items-center gap-1 rounded-lg border border-slate-800 px-2.5 py-1">
                        <span className="rounded bg-blue-500/15 px-1 py-[1px] text-[6px] font-medium text-blue-400">JS</span>
                        <span className="rounded bg-green-500/15 px-1 py-[1px] text-[6px] font-medium text-green-400">Python</span>
                        <span className="rounded bg-slate-700 px-1 py-[1px] text-[6px] font-medium text-slate-400">cURL</span>
                        <span className="ml-auto flex items-center gap-1 text-[6px] text-emerald-400 font-medium">
                          <CheckCircle size={7} /> SDK listo
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom status */}
                  <div className="border-t border-slate-800 px-3 py-1 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[6px] text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      99.9% uptime
                    </span>
                    <span className="text-[6px] text-slate-500">Rate limit: 1000 req/min</span>
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>

        <ScrollReveal>
          <FeatureRow
            kicker="AUTOMATIZACIÓN"
            title="Webhooks y Eventos"
            description="Recibe notificaciones en tiempo real cuando ocurren eventos. Integra WizeHub con tu flujo de trabajo sin polling."
            reverse
            bullets={[
              'Webhooks para mensaje nuevo, enviado, leído',
              'Reintentos automáticos',
              'Eventos de contacto y conversación'
            ]}
            ctaLabel="Conocer webhooks"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/webhooks/config">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-wz-primary/20 text-[8px] font-bold text-wz-primary">W</span>
                      <span className="text-[9px] font-semibold text-slate-100">Configurar Webhook</span>
                    </div>
                  </div>

                  <div className="flex-1 px-3 py-2 space-y-2">
                    {/* Endpoint URL */}
                    <div>
                      <p className="text-[7px] font-semibold text-slate-400 mb-1">URL del endpoint</p>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1">
                        <span className="text-[6px] text-slate-500 flex-1">https://mi-app.com/wizehub-hook</span>
                        <Copy size={7} className="shrink-0 text-slate-500" />
                      </div>
                    </div>

                    {/* Secret */}
                    <div>
                      <p className="text-[7px] font-semibold text-slate-400 mb-1">Secreto de verificación</p>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1">
                        <Key size={8} className="text-amber-400" />
                        <span className="text-[6px] font-mono text-slate-300 flex-1">whsec_a1b2c3d4e5f6g7h8i9j0</span>
                        <Copy size={7} className="shrink-0 text-slate-500" />
                      </div>
                    </div>

                    {/* Events to subscribe */}
                    <div>
                      <p className="text-[7px] font-semibold text-slate-400 mb-1">Eventos a suscribir</p>
                      <div className="space-y-0.5">
                        {[
                          { label: "message.new", desc: "Nuevo mensaje entrante", on: true },
                          { label: "message.sent", desc: "Mensaje enviado", on: true },
                          { label: "message.delivered", desc: "Mensaje entregado", on: true },
                          { label: "message.read", desc: "Mensaje leído", on: false },
                          { label: "contact.created", desc: "Nuevo contacto", on: true },
                          { label: "conversation.assigned", desc: "Conversación asignada", on: false },
                        ].map((ev) => (
                          <div key={ev.label} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2 py-1">
                            <div className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded ${ev.on ? "bg-wz-primary" : "bg-slate-700"}`}>
                              {ev.on && <CheckCircle size={8} className="text-white" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[7px] font-mono font-semibold text-slate-200">{ev.label}</p>
                              <p className="text-[6px] text-slate-500">{ev.desc}</p>
                            </div>
                            <span className={`rounded px-1 py-[1px] text-[5px] ${ev.on ? "bg-emerald-500/15 text-emerald-400" : "bg-slate-800 text-slate-600"}`}>
                              {ev.on ? "Activo" : "Inactivo"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Retry config */}
                    <div className="flex items-center justify-between rounded-lg border border-slate-800 px-2 py-1">
                      <span className="text-[7px] text-slate-400">Reintentos automáticos</span>
                      <span className="rounded-full bg-slate-800 px-1.5 py-0.5 text-[6px] text-slate-300">3 intentos · 30s intervalo</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-slate-800 px-3 py-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1 rounded-full bg-slate-800 px-1.5 py-0.5 text-[6px] text-slate-400">Probar endpoint</span>
                    <span className="rounded-lg bg-wz-primary/15 px-2 py-0.5 text-[7px] font-medium text-wz-primary">Guardar</span>
                  </div>
                </div>
              </DesktopMockup>
            }
          />
        </ScrollReveal>

        <ScrollReveal>
          <FeatureRow
            kicker="FLEXIBILIDAD"
            title="Archivos y Medios"
            description="Carga y descarga imágenes, PDF, audios. Los archivos se integran con el resto de WizeHub."
            bullets={[
              'Soporte para imágenes, PDF, audios, videos',
              'URLs firmadas para descargas seguras',
              'Limpieza automática de archivos'
            ]}
            ctaLabel="Explorar"
            ctaHref="#"
            mockContent={
              <DesktopMockup url="dashboard.wizehub.com/archivos">
                <div className="flex h-full flex-col bg-wz-bg text-slate-200">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-wz-primary/20 text-[8px] font-bold text-wz-primary">W</span>
                      <span className="text-[9px] font-semibold text-slate-100">Archivos</span>
                    </div>
                    <span className="rounded-full bg-wz-primary/15 px-1.5 py-0.5 text-[6px] font-medium text-wz-primary">+ Subir archivo</span>
                  </div>

                  {/* Search/filter */}
                  <div className="flex items-center gap-1 border-b border-slate-800 px-3 py-1.5">
                    {["Todos", "PDF", "Imágenes", "Audios", "Videos"].map((f) => (
                      <span key={f} className={`rounded-full px-1.5 py-0.5 text-[6px] ${f === "Todos" ? "bg-wz-primary/15 text-wz-primary font-medium" : "text-slate-500"}`}>
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* File grid */}
                  <div className="flex-1 px-3 py-1.5 space-y-1">
                    {[
                      { name: "Factura_Junio_2026.pdf", size: "2.4 MB", type: "pdf", from: "WhatsApp · Laura M.", time: "Hoy 10:30" },
                      { name: "foto_producto.jpg", size: "1.8 MB", type: "image", from: "API · POST /files", time: "Ayer 15:22" },
                      { name: "mensaje_bienvenida.mp3", size: "4.1 MB", type: "audio", from: "Telegram · Ricardo P.", time: "Ayer 09:15" },
                      { name: "video_tutorial.mp4", size: "24 MB", type: "video", from: "API · POST /files", time: "23/06" },
                      { name: "Contrato_Servicio.pdf", size: "1.2 MB", type: "pdf", from: "Messenger · Sofía V.", time: "22/06" },
                      { name: "captura_pantalla.png", size: "0.6 MB", type: "image", from: "Instagram · Ana M.", time: "22/06" },
                    ].map((f) => (
                      <div key={f.name} className="flex items-center gap-2 rounded-lg border border-slate-800 px-2.5 py-1.5">
                        <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[9px] ${
                          f.type === "pdf" ? "bg-red-500/15 text-red-400" :
                          f.type === "image" ? "bg-blue-500/15 text-blue-400" :
                          f.type === "audio" ? "bg-purple-500/15 text-purple-400" :
                          "bg-amber-500/15 text-amber-400"
                        }`}>
                          {f.type === "pdf" ? <FileText size={12} /> :
                           f.type === "image" ? <ImageIcon size={12} /> :
                           f.type === "audio" ? <Headphones size={12} /> :
                           "🎬"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="truncate text-[8px] font-semibold text-slate-200">{f.name}</p>
                            <span className="shrink-0 text-[6px] text-slate-500">{f.size}</span>
                          </div>
                          <p className="truncate text-[6px] text-slate-500">{f.from} · {f.time}</p>
                        </div>
                        <Download size={10} className="shrink-0 text-slate-500" />
                      </div>
                    ))}
                  </div>

                  {/* Upload bar */}
                  <div className="border-t border-slate-800 px-3 py-1.5">
                    <div className="rounded-lg border border-dashed border-slate-700 px-3 py-2 text-center">
                      <p className="text-[7px] text-slate-500">Arrastra archivos aquí o <span className="text-wz-primary font-medium">selecciona desde tu equipo</span></p>
                      <p className="text-[6px] text-slate-600 mt-0.5">PDF, imágenes, audio, video · Max 50 MB</p>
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
            title="Crea tus Propios Canales"
            description="La API hace posible cualquier integración."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <ScrollReveal>
              <Card
                icon={Smartphone}
                title="App Móvil Propia"
                description="Crea tu app de atención al cliente con WizeHub como backend. Tus usuarios ven el mismo contexto que en web."
                delay={0}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={Globe}
                title="Portal de Clientes"
                description="Tu sitio web conectado a WizeHub. Los clientes escriben en tu portal, los agentes responden desde la plataforma."
                delay={0.1}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Card
                icon={Link}
                title="Canales Legados"
                description="¿Tienes un sistema antiguo? Intégralo vía API. WizeHub actúa como middleware entre tu legacy y nuevas herramientas."
                delay={0.2}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-slate-100 dark:bg-slate-800/80 rounded-lg p-8">
          <SectionHead
            kicker="DETALLES TÉCNICOS"
            title="Lo que Necesitas Saber"
            description="Especificaciones de la API para desarrolladores."
          />
          <ul className="mt-8 space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex items-start">
              <span className="mr-3 font-semibold text-slate-900 dark:text-slate-100">•</span>
              <span><strong>Rate Limits:</strong> 1000 req/min por token. Upgradeable según plan.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-semibold text-slate-900 dark:text-slate-100">•</span>
              <span><strong>Autenticación:</strong> JWT. Genera tokens desde tu dashboard.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-semibold text-slate-900 dark:text-slate-100">•</span>
              <span><strong>Versionado:</strong> API v1 estable. Cambios anunciados 30 días antes.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 font-semibold text-slate-900 dark:text-slate-100">•</span>
              <span><strong>SLA:</strong> 99.9% uptime. Status.wizehub.com para estatus en vivo.</span>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Construye tu Canal"
        description="La API de WizeHub hace posible cualquier integración."
        primaryLabel="Ver Documentación"
        primaryHref="#"
        secondaryLabel="Solicitar Acceso"
        secondaryHref="/contact"
      />
    </>
  )
}
