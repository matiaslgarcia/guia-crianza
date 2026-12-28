import chaptersData from '../content/chapters.json'

export interface ChapterSection {
  id: string
  heading: string
  body: string
}

export interface Chapter {
  slug: string
  order: number
  title: string
  shortTitle: string
  group: string
  summary: string
  disclaimer: string
  sections: ChapterSection[]
}

export const chapters = chaptersData.chapters as Chapter[]

/** Etiquetas legibles por grupo de capítulo. */
export const GROUP_LABELS: Record<string, string> = {
  embarazo: 'Embarazo y primer año',
  guias: 'Guías temáticas',
  detalle: 'Más detalle y Argentina',
}

/** Orden de los grupos en el menú y el índice. */
export const GROUP_ORDER = ['embarazo', 'guias', 'detalle']

/** Devuelve los capítulos agrupados por grupo temático, ya ordenados. */
export function getChaptersByGroup(): { group: string; label: string; chapters: Chapter[] }[] {
  return GROUP_ORDER.map((group) => ({
    group,
    label: GROUP_LABELS[group] ?? group,
    chapters: chapters.filter((chapter) => chapter.group === group),
  }))
}

/** Busca un capítulo por su slug. */
export function getChapterBySlug(slug: string | undefined): Chapter | undefined {
  if (!slug) return undefined
  return chapters.find((chapter) => chapter.slug === slug)
}

/** Devuelve el capítulo anterior y el siguiente según el orden. */
export function getChapterNeighbors(slug: string): { prev?: Chapter; next?: Chapter } {
  const index = chapters.findIndex((chapter) => chapter.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? chapters[index - 1] : undefined,
    next: index < chapters.length - 1 ? chapters[index + 1] : undefined,
  }
}
