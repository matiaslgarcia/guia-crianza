import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SearchBox } from '../components/SearchBox'
import { useSearch } from '../hooks/useSearch'
import type { SearchEntry } from '../hooks/useSearch'

interface ResultGroup {
  chapterSlug: string
  chapterTitle: string
  entries: SearchEntry[]
}

/** Agrupa los resultados por capítulo, conservando el orden de aparición. */
function groupResults(entries: SearchEntry[]): ResultGroup[] {
  const groups: ResultGroup[] = []
  for (const entry of entries) {
    let group = groups.find((item) => item.chapterSlug === entry.chapterSlug)
    if (!group) {
      group = { chapterSlug: entry.chapterSlug, chapterTitle: entry.chapterTitle, entries: [] }
      groups.push(group)
    }
    group.entries.push(entry)
  }
  return groups
}

/** Página de búsqueda sobre el índice local (Fuse.js). */
export function SearchPage() {
  const [params] = useSearchParams()
  const query = params.get('q') ?? ''
  const results = useSearch(query)
  const groups = useMemo(() => groupResults(results), [results])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-4 font-display text-2xl font-bold text-warm-900">Buscar</h1>
        <SearchBox autoFocus initialValue={query} />
      </div>

      {query.trim() === '' ? (
        <p className="text-warm-800/80">Escribí una palabra o frase para buscar en toda la guía.</p>
      ) : results.length === 0 ? (
        <p className="text-warm-800/80">
          No encontramos resultados para <strong>“{query}”</strong>. Probá con otra palabra.
        </p>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-warm-800/80">
            {results.length} resultado(s) para <strong>“{query}”</strong>.
          </p>
          {groups.map((group) => (
            <section key={group.chapterSlug}>
              <h2 className="mb-2 font-semibold text-terracotta-dark">{group.chapterTitle}</h2>
              <ul className="space-y-2">
                {group.entries.map((entry) => (
                  <li key={`${entry.chapterSlug}-${entry.headingId}`}>
                    <Link
                      to={`/capitulo/${entry.chapterSlug}#${entry.headingId}`}
                      className="block rounded-2xl border border-cream-300 bg-white/70 p-4 shadow-soft transition hover:border-terracotta/40"
                    >
                      <span className="font-semibold text-warm-900">{entry.heading}</span>
                      <span className="mt-1 block line-clamp-2 text-sm text-warm-800/80">{entry.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
