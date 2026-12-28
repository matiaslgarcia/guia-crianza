import { Link } from 'react-router-dom'
import type { Chapter } from '../lib/chapters'
import { GROUP_LABELS } from '../lib/chapters'

/** Tarjeta de acceso a un capítulo del índice. */
export function ChapterCard({ chapter }: { chapter: Chapter }) {
  return (
    <Link
      to={`/capitulo/${chapter.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-terracotta/40 hover:shadow-md"
    >
      <span className="mb-2 inline-block w-fit rounded-full bg-sage/15 px-3 py-0.5 text-xs font-semibold text-sage-dark">
        {GROUP_LABELS[chapter.group] ?? chapter.group}
      </span>
      <h3 className="text-lg font-bold text-warm-900 group-hover:text-terracotta-dark">
        {chapter.shortTitle}
      </h3>
      {chapter.summary ? (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-warm-800/90">{chapter.summary}</p>
      ) : null}
    </Link>
  )
}
