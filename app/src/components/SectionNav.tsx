import type { ChapterSection } from '../lib/chapters'

/** Índice lateral de secciones de un capítulo (visible en desktop). */
export function SectionNav({ sections }: { sections: ChapterSection[] }) {
  if (sections.length === 0) return null

  return (
    <nav aria-label="Secciones del capítulo" className="text-sm">
      <p className="mb-2 font-semibold uppercase tracking-wide text-warm-800/70">En este capítulo</p>
      <ul className="space-y-1 border-l border-cream-300">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="block border-l-2 border-transparent py-1 pl-3 text-warm-800/90 transition hover:border-terracotta hover:text-terracotta-dark"
            >
              {section.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
