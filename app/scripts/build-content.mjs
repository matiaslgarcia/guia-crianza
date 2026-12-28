// Script de build de contenido (Node ESM).
// Lee los capítulos Markdown de ../guia-crianza y genera:
//   - src/content/chapters.json     (capítulos con metadatos y secciones)
//   - src/content/searchIndex.json  (índice plano de búsqueda por sección)
// Se ejecuta antes de dev/build mediante los scripts "predev" y "prebuild".

import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const CONTENT_DIR = resolve(process.cwd(), '..', 'guia-crianza')
const OUT_DIR = resolve(process.cwd(), 'src', 'content')

/** Convierte un texto en un id/slug: minúsculas, sin acentos, con guiones. */
function slugify(input) {
  return String(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita diacríticos (acentos)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // deja solo alfanuméricos, espacios y guiones
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Devuelve el número inicial del nombre de archivo (01, 02, ...). */
function orderFromFilename(filename) {
  const match = /^(\d+)/.exec(filename)
  return match ? Number.parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER
}

/** Asigna el grupo temático según el orden del capítulo. */
function groupFromOrder(order) {
  if (order <= 13) return 'embarazo'
  if (order <= 17) return 'guias'
  return 'detalle'
}

/** Quita el prefijo "NN — " del título si existe. */
function shortTitleFrom(title) {
  return title.replace(/^\s*\d+\s*[—–-]\s*/, '').trim()
}

/** Limpia un fragmento de Markdown y devuelve texto plano. */
function stripMarkdown(text) {
  return String(text)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // imágenes
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // enlaces -> texto
    .replace(/`{1,3}/g, '') // code spans/bloques
    .replace(/^\s{0,3}#{1,6}\s*/gm, ' ') // encabezados
    .replace(/^\s{0,3}>\s?/gm, ' ') // blockquotes
    .replace(/\|/g, ' ') // tablas
    .replace(/[*_~]/g, '') // énfasis
    .replace(/^\s*[-*+]\s+/gm, ' ') // viñetas
    .replace(/^\s*\d+\.\s+/gm, ' ') // listas numeradas
    .replace(/^-{3,}\s*$/gm, ' ') // separadores
    .replace(/\s+/g, ' ')
    .trim()
}

/** Extrae el primer párrafo de texto llano (ignora títulos, citas y tablas). */
function extractSummary(lines) {
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    if (/^#{1,6}\s/.test(line)) continue // encabezado
    if (line.startsWith('>')) continue // blockquote
    if (line.startsWith('|')) continue // tabla
    if (/^-{3,}$/.test(line)) continue // separador
    if (/^[-*+]\s/.test(line)) continue // viñeta
    if (/^\d+\.\s/.test(line)) continue // lista numerada
    const text = stripMarkdown(line)
    if (!text) continue
    return text.length > 160 ? `${text.slice(0, 157).trimEnd()}...` : text
  }
  return ''
}

/** Extrae la primera línea de aviso (blockquote que empieza con ">"). */
function extractDisclaimer(lines) {
  for (const raw of lines) {
    const line = raw.trim()
    if (line.startsWith('>')) return line.replace(/^>\s?/, '').trim()
  }
  return ''
}

/** Divide el contenido en secciones por encabezados "## " y arma el preámbulo. */
function parseSections(markdown) {
  const lines = markdown.split(/\r?\n/)
  const sections = []
  const preamble = []
  const usedIds = new Set()
  let current = null

  const pushCurrent = () => {
    if (!current) return
    const body = current.bodyLines.join('\n').trim()
    delete current.bodyLines
    current.body = body
    sections.push(current)
  }

  for (const line of lines) {
    const heading = /^##\s+(.*)$/.exec(line)
    if (heading) {
      pushCurrent()
      const title = heading[1].trim()
      let id = slugify(title) || 'seccion'
      if (usedIds.has(id)) {
        let n = 2
        while (usedIds.has(`${id}-${n}`)) n += 1
        id = `${id}-${n}`
      }
      usedIds.add(id)
      current = { id, heading: title, bodyLines: [] }
    } else if (current) {
      current.bodyLines.push(line)
    } else {
      preamble.push(line)
    }
  }
  pushCurrent()

  // Si no hubo ninguna sección "## ", usamos todo el contenido como una única sección.
  if (sections.length === 0) {
    const body = markdown.trim()
    sections.push({ id: 'contenido', heading: 'Contenido', body })
    return sections
  }

  // Preámbulo: contenido antes del primer "## ". Se conserva como "Introducción"
  // si queda texto útil (se descartan el título "#" y el aviso ">").
  const preambleBody = preamble
    .filter((l) => {
      const t = l.trim()
      return t && !t.startsWith('#') && !t.startsWith('>') && !/^-{3,}$/.test(t)
    })
    .join('\n')
    .trim()

  if (preambleBody) {
    sections.unshift({ id: 'introduccion', heading: 'Introducción', body: preambleBody })
  }

  return sections
}

function buildChapter(filename, raw) {
  const lines = raw.split(/\r?\n/)
  const slug = filename.replace(/\.md$/i, '')
  const order = orderFromFilename(filename)
  const titleLine = lines.find((l) => /^#\s+/.test(l.trim()))
  const title = titleLine ? titleLine.trim().replace(/^#\s+/, '').trim() : slug

  return {
    slug,
    order,
    title,
    shortTitle: shortTitleFrom(title),
    group: groupFromOrder(order),
    summary: extractSummary(lines),
    disclaimer: extractDisclaimer(lines),
    sections: parseSections(raw),
  }
}

function main() {
  const files = readdirSync(CONTENT_DIR)
    .filter((f) => f.toLowerCase().endsWith('.md') && f.toLowerCase() !== 'readme.md')
    .sort((a, b) => orderFromFilename(a) - orderFromFilename(b))

  const chapters = files.map((f) => buildChapter(f, readFileSync(join(CONTENT_DIR, f), 'utf8')))

  const chapterJson = {
    generatedAt: new Date().toISOString(),
    chapters,
  }

  const searchIndex = chapters.flatMap((ch) =>
    ch.sections.map((section) => ({
      chapterSlug: ch.slug,
      chapterTitle: ch.title,
      order: ch.order,
      heading: section.heading,
      headingId: section.id,
      text: stripMarkdown(section.body),
    })),
  )

  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(join(OUT_DIR, 'chapters.json'), `${JSON.stringify(chapterJson, null, 2)}\n`, 'utf8')
  writeFileSync(join(OUT_DIR, 'searchIndex.json'), `${JSON.stringify(searchIndex, null, 2)}\n`, 'utf8')

  const totalSections = chapters.reduce((acc, ch) => acc + ch.sections.length, 0)
  // eslint-disable-next-line no-console
  console.log(
    `[build-content] ${chapters.length} capítulos y ${totalSections} secciones generados en src/content/.`,
  )
}

main()
