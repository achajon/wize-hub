'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react'

const productLinks = [
  { href: '/dashboard', label: 'Dashboard Colaborativo', desc: 'Bandeja unificada para equipos' },
  { href: '/mobile', label: 'Apps móviles', desc: 'Responde desde iOS y Android' },
  { href: '/integrations', label: 'Integraciones', desc: 'Conecta tus herramientas' },
  { href: '/wizeflow', label: 'WizeFlow', desc: 'Bots e IA a medida' },
]

const channelLinks = [
  { href: '/whatsapp', label: 'WhatsApp', desc: 'API oficial para negocios' },
  { href: '/livechat', label: 'Live Chat', desc: 'Widget para tu sitio web' },
  { href: '/email-channel', label: 'Email', desc: 'Convierte correos en conversaciones' },
  { href: '/instagram', label: 'Instagram', desc: 'DMs y comentarios' },
  { href: '/facebook', label: 'Facebook Messenger', desc: 'Atención unificada' },
  { href: '/telegram', label: 'Telegram', desc: 'Mensajería rápida y segura' },
  { href: '/api-channels', label: 'API de Canales', desc: 'Conecta cualquier canal' },
]

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdown, setDropdown] = useState<'producto' | 'canales' | null>(null)
  const { theme, toggle } = useTheme()
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setDropdown(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    let wasDesktop = window.innerWidth >= 1024
    const onResize = () => {
      const isDesktop = window.innerWidth >= 1024
      if (wasDesktop !== isDesktop) {
        setMobileOpen(false)
        setDropdown(null)
        wasDesktop = isDesktop
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeAll = useCallback(() => {
    setMobileOpen(false)
    setDropdown(null)
  }, [])

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] bg-wz-bg2 text-white px-4 py-2 rounded-lg" href="#main">Saltar al contenido</a>
      <nav ref={navRef} className="sticky top-0 z-50 bg-white/85 dark:bg-wz-bg2/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-700" aria-label="Principal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-[64px] sm:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-extrabold text-lg sm:text-xl text-slate-900 dark:text-slate-100">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg wz-gradient inline-flex items-center justify-center text-white text-xs sm:text-sm font-black">W</span>
            WizeHub
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            <div className="relative" onMouseEnter={() => setDropdown('producto')} onMouseLeave={() => setDropdown(null)}>
              <button onClick={() => setDropdown(dropdown === 'producto' ? null : 'producto')} className="flex items-center gap-1 font-medium text-sm text-slate-700 dark:text-slate-200 hover:text-wz-primary transition">
                Producto
                <ChevronDown size={14} className={`transition-transform ${dropdown === 'producto' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`${dropdown === 'producto' ? 'grid' : 'hidden'} absolute top-full left-1/2 -translate-x-1/2 pt-2 min-w-[480px] grid-cols-2 gap-1 p-4 bg-white dark:bg-wz-bg2 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl`}>
                {productLinks.map(l => (
                  <Link key={l.href} href={l.href} onClick={closeAll} className="p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                    <strong className="block text-sm text-slate-900 dark:text-slate-100">{l.label}</strong>
                    <small className="text-slate-500 dark:text-slate-400">{l.desc}</small>
                  </Link>
                ))}
              </div>
            </div>
            <div className="relative" onMouseEnter={() => setDropdown('canales')} onMouseLeave={() => setDropdown(null)}>
              <button onClick={() => setDropdown(dropdown === 'canales' ? null : 'canales')} className="flex items-center gap-1 font-medium text-sm text-slate-700 dark:text-slate-200 hover:text-wz-primary transition">
                Canales
                <ChevronDown size={14} className={`transition-transform ${dropdown === 'canales' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`${dropdown === 'canales' ? 'grid' : 'hidden'} absolute top-full left-1/2 -translate-x-1/2 pt-2 min-w-[480px] grid-cols-2 gap-1 p-4 bg-white dark:bg-wz-bg2 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl`}>
                {channelLinks.map(l => (
                  <Link key={l.href} href={l.href} onClick={closeAll} className="p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                    <strong className="block text-sm text-slate-900 dark:text-slate-100">{l.label}</strong>
                    <small className="text-slate-500 dark:text-slate-400">{l.desc}</small>
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/wizeflow" onClick={closeAll} className="font-medium text-sm text-slate-700 dark:text-slate-200 hover:text-wz-primary transition">WizeFlow</Link>
            <Link href="/pricing" onClick={closeAll} className="font-medium text-sm text-slate-700 dark:text-slate-200 hover:text-wz-primary transition">Precios</Link>
            <Link href="/contact" onClick={closeAll} className="font-medium text-sm text-slate-700 dark:text-slate-200 hover:text-wz-primary transition">Contacto</Link>
          </div>

          {/* Desktop CTA + dark mode */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <button onClick={toggle} className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg border border-slate-200 dark:border-slate-600 flex items-center justify-center text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition" aria-label="Cambiar tema">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <Link href="/contact" className="px-3 xl:px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-wz-primary hover:text-wz-primary transition">Iniciar sesión</Link>
            <Link href="/pricing" className="px-3 xl:px-4 py-2 rounded-xl text-sm font-semibold wz-gradient text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition">Prueba gratis</Link>
          </div>

          {/* Mobile toggle */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            <button onClick={toggle} className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 dark:border-slate-600 flex items-center justify-center text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition" aria-label="Cambiar tema">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition" aria-label="Menú" aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile backdrop & panel */}
        {mobileOpen && (
          <>
            <div className="lg:hidden fixed inset-0 top-[64px] sm:top-[72px] z-40 bg-black/40" onClick={() => setMobileOpen(false)} />
            <div className="lg:hidden fixed top-[64px] sm:top-[72px] right-0 z-50 h-[calc(100vh-64px)] sm:h-[calc(100vh-72px)] w-full max-w-sm bg-white dark:bg-wz-bg2 border-l border-slate-200 dark:border-slate-700 shadow-2xl">
          <div className="h-full overflow-y-auto p-5 sm:p-6">
            <div className="space-y-5 sm:space-y-6">
              <div>
                <button onClick={() => setDropdown(dropdown === 'producto' ? null : 'producto')} className="flex items-center justify-between w-full text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-2">
                  Producto
                  <ChevronDown size={14} className={`transition-transform ${dropdown === 'producto' ? 'rotate-180' : ''}`} />
                </button>
                <div className={`space-y-0.5 overflow-hidden transition-all duration-200 ${dropdown === 'producto' ? 'max-h-96' : 'max-h-0'}`}>
                  {productLinks.map(l => (
                    <Link key={l.href} href={l.href} onClick={closeAll} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                      <span className="font-medium text-sm">{l.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <button onClick={() => setDropdown(dropdown === 'canales' ? null : 'canales')} className="flex items-center justify-between w-full text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-2">
                  Canales
                  <ChevronDown size={14} className={`transition-transform ${dropdown === 'canales' ? 'rotate-180' : ''}`} />
                </button>
                <div className={`space-y-0.5 overflow-hidden transition-all duration-200 ${dropdown === 'canales' ? 'max-h-96' : 'max-h-0'}`}>
                  {channelLinks.map(l => (
                    <Link key={l.href} href={l.href} onClick={closeAll} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                      <span className="font-medium text-sm">{l.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-2">Empresa</p>
                <div className="space-y-0.5">
                  <Link href="/pricing" onClick={closeAll} className="block p-2.5 rounded-lg font-medium text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Precios</Link>
                  <Link href="/contact" onClick={closeAll} className="block p-2.5 rounded-lg font-medium text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Contacto</Link>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <Link href="/contact" onClick={closeAll} className="block w-full py-2.5 text-center rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-wz-primary hover:text-wz-primary transition">Iniciar sesión</Link>
                <Link href="/pricing" onClick={closeAll} className="block w-full py-2.5 text-center rounded-xl text-sm font-semibold wz-gradient text-white shadow-lg shadow-indigo-500/30">Prueba gratis</Link>
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </nav>
    </>
  )
}
