import Fuse from 'fuse.js'
import { useMemo } from 'react'
import searchIndexData from '../content/searchIndex.json'

export interface SearchEntry {
  chapterSlug: string
  chapterTitle: string
  order: number
  heading: string
  headingId: string
  text: string
}

const searchIndex = searchIndexData as SearchEntry[]

/**
 * Crea un buscador local a partir de un índice. Devuelve una función que recibe
 * una consulta y retorna las entradas más relevantes. Es pura y testeable.
 */
export function createSearcher(entries: SearchEntry[]) {
  const fuse = new Fuse(entries, {
    includeScore: true,
    threshold: 0.35,
    ignoreLocation: true,
    keys: [
      { name: 'heading', weight: 0.6 },
      { name: 'text', weight: 0.3 },
      { name: 'chapterTitle', weight: 0.1 },
    ],
  })

  return (query: string): SearchEntry[] => {
    const clean = query.trim()
    if (!clean) return []
    return fuse.search(clean).map((result) => result.item)
  }
}

/** Hook que expone una búsqueda memoizada sobre el índice de contenido. */
export function useSearch(query: string): SearchEntry[] {
  const searcher = useMemo(() => createSearcher(searchIndex), [])
  return useMemo(() => searcher(query), [searcher, query])
}
