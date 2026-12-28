import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Callout } from '../components/Callout'
import { MarkdownView } from '../components/MarkdownView'
import { SectionNav } from '../components/SectionNav'
import { getChapterBySlug, getChapterNeighbors } from '../lib/chapters'
import { NotFoundPage } from './NotFoundPage'

/** Página de lectura de un capítulo. */
export function ChapterPage() {
  const { slug } = useParams<{ slug: string }>()
  const { hash } = useLocation()
  const chapter = getChapterBySlug(slug)

  // Al cambiar de capítulo o de hash (por ejemplo, desde el buscador), desplaza a la sección.
  useEffect(() => {
    if (!chapter) return
    const targetId = hash.replace('#', '')
    if (!targetId) {
      window.scrollTo({ top: 0 })
      return
    }
    const target = document.getElementById(decodeURIComponent(targetId))
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [chapter, slug, hash])

  if (!chapter) {
    return <NotFoundPage />
  }

  const { prev, next } = getChapterNeighbors(chapter.slug)

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10">
      <article className="min-w-0">
        <header className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-dark">
            Capítulo {chapter.order}
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-warm-900">{chapter.shortTitle}</h1>
        </header>

        {chapter.disclaimer ? (
          <Callout tone="warning" className="mb-8">
            <MarkdownView markdown={chapter.disclaimer} />
          </Callout>
        ) : null}

        <div className="space-y-8">
          {chapter.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-3 font-display text-2xl font-bold text-warm-900">{section.heading}</h2>
              <MarkdownView markdown={section.body} />
            </section>
          ))}
        </div>

        <nav className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-cream-300 pt-5">
          {prev ? (
            <Link
              to={`/capitulo/${prev.slug}`}
              className="rounded-xl border border-cream-300 px-4 py-2 text-sm font-medium text-warm-800 transition hover:border-terracotta/40"
            >
              ← {prev.shortTitle}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/capitulo/${next.slug}`}
              className="rounded-xl border border-cream-300 px-4 py-2 text-sm text-right font-medium text-warm-800 transition hover:border-terracotta/40"
            >
              {next.shortTitle} →
            </Link>
          ) : null}
        </nav>
      </article>

      <aside className="mt-10 hidden lg:mt-0 lg:block">
        <div className="sticky top-20">
          <SectionNav sections={chapter.sections} />
        </div>
      </aside>
    </div>
  )
}
