import { Link } from 'react-router-dom'
import { ChapterCard } from '../components/ChapterCard'
import { SearchBox } from '../components/SearchBox'
import { getChapterBySlug, getChaptersByGroup } from '../lib/chapters'

const QUICK_LINKS = [
  { slug: '15-guia-llanto-y-sueno', title: 'Llanto y sueño', hint: 'Rutinas, despertares y calma.' },
  { slug: '16-salud-emergencias-y-vacunas', title: 'Salud y urgencias', hint: 'Cuándo consultar y señales de alarma.' },
  { slug: '14-guia-alimentacion', title: 'Alimentación', hint: 'Lactancia, fórmula y primeros sólidos.' },
  { slug: '26-vacunas-argentina', title: 'Vacunas', hint: 'Calendario de Argentina.' },
]

/** Página de inicio: hero cálido, accesos rápidos y el índice completo. */
export function HomePage() {
  const groups = getChaptersByGroup()

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-terracotta/15 via-cream-100 to-sage/15 p-6 shadow-soft sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-dark">
          Para el usuario y su pareja
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-warm-900 sm:text-4xl">
          Guía de Crianza
        </h1>
        <p className="mt-3 max-w-2xl text-warm-800">
          Una guía cálida y práctica para acompañarlos desde el embarazo y el primer año del bebé. Todo el
          contenido está disponible sin conexión, en el teléfono.
        </p>
        <div className="mt-5 max-w-xl">
          <SearchBox />
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl font-bold text-warm-900">Accesos rápidos</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map((quick) => {
            const chapter = getChapterBySlug(quick.slug)
            if (!chapter) return null
            return (
              <Link
                key={quick.slug}
                to={`/capitulo/${chapter.slug}`}
                className="flex flex-col rounded-2xl bg-sage/15 p-5 shadow-soft transition hover:-translate-y-0.5 hover:bg-sage/25"
              >
                <span className="font-bold text-warm-900">{quick.title}</span>
                <span className="mt-1 text-sm text-warm-800/80">{quick.hint}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.group}>
          <h2 className="mb-4 font-display text-2xl font-bold text-warm-900">{group.label}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.chapters.map((chapter) => (
              <ChapterCard key={chapter.slug} chapter={chapter} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
