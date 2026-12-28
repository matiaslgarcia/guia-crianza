import { createSearcher } from './useSearch'
import type { SearchEntry } from './useSearch'

const index: SearchEntry[] = [
  {
    chapterSlug: 'a',
    chapterTitle: 'Alimentación',
    order: 14,
    heading: 'Lactancia materna',
    headingId: 'lactancia-materna',
    text: 'La lactancia materna es el alimento recomendado durante los primeros meses.',
  },
  {
    chapterSlug: 'b',
    chapterTitle: 'Vacunas',
    order: 26,
    heading: 'Calendario nacional',
    headingId: 'calendario-nacional',
    text: 'El calendario nacional de vacunación incluye BCG y hepatitis B al nacer.',
  },
]

describe('createSearcher', () => {
  it('devuelve resultados relevantes para una consulta', () => {
    const search = createSearcher(index)
    const results = search('lactancia')

    expect(results.length).toBeGreaterThan(0)
    expect(results[0].heading).toBe('Lactancia materna')
  })

  it('encuentra por contenido, no solo por título', () => {
    const search = createSearcher(index)
    const results = search('BCG')

    expect(results.some((entry) => entry.chapterSlug === 'b')).toBe(true)
  })

  it('devuelve un arreglo vacío con una consulta vacía', () => {
    const search = createSearcher(index)
    expect(search('   ')).toEqual([])
  })
})
