import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { getChaptersByGroup } from '../lib/chapters'
import { cn } from '../lib/cn'

const MAIN_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/buscar', label: 'Buscar' },
  { to: '/checklists', label: 'Checklists' },
  { to: '/recordatorios', label: 'Recordatorios de vacunas' },
  { to: '/ajustes', label: 'Ajustes' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'block rounded-xl px-3 py-2 text-sm font-medium transition',
    isActive ? 'bg-terracotta/15 text-terracotta-dark' : 'text-warm-800 hover:bg-cream-200/70',
  )

/** Estructura general: encabezado, menú lateral y pie. */
export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const groups = getChaptersByGroup()

  // Cierra el menú al cambiar de ruta.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-cream-300 bg-cream-50/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            className="rounded-xl p-2 text-warm-800 transition hover:bg-cream-200"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <Link to="/" className="font-display text-lg font-extrabold text-terracotta-dark">
            Guía de Crianza
          </Link>
          <Link
            to="/buscar"
            className="ml-auto flex items-center gap-2 rounded-full border border-cream-300 bg-white/80 px-4 py-2 text-sm font-medium text-warm-800 transition hover:border-terracotta/40"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Buscar
          </Link>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-40">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-warm-900/40"
          />
          <aside className="absolute left-0 top-0 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-cream-50 p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-base font-extrabold text-terracotta-dark">Menú</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="rounded-lg p-1.5 text-warm-800 transition hover:bg-cream-200"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="space-y-1">
              {MAIN_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-5 space-y-4">
              {groups.map((group) => (
                <div key={group.group}>
                  <p className="mb-1 px-3 text-xs font-bold uppercase tracking-wide text-sage-dark">
                    {group.label}
                  </p>
                  <nav className="space-y-0.5">
                    {group.chapters.map((chapter) => (
                      <NavLink
                        key={chapter.slug}
                        to={`/capitulo/${chapter.slug}`}
                        className={linkClass}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="mr-1 text-warm-800/50">{chapter.order}.</span>
                        {chapter.shortTitle}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              ))}
            </div>
          </aside>
        </div>
      ) : null}

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-cream-300 bg-cream-100">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 text-xs leading-relaxed text-warm-800/80">
          <p className="font-semibold text-warm-800">Descargo de responsabilidad</p>
          <p className="mt-1">
            Este material es educativo y de referencia. No reemplaza al obstetra, matrona/partera ni pediatra.
            Ante cualquier duda o señal de alarma, consultá a tu profesional de salud. Los tiempos, controles y
            esquemas pueden variar según el país y el centro de salud.
          </p>
        </div>
      </footer>
    </div>
  )
}
