import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router-dom'
import remarkGfm from 'remark-gfm'

/**
 * Convierte un enlace relativo a un archivo Markdown del contenido en una ruta
 * interna de la app. Por ejemplo:
 *   "16-salud-emergencias-y-vacunas.md" -> "/capitulo/16-salud-emergencias-y-vacunas"
 *   "README.md"                         -> "/"
 * Devuelve `null` cuando el enlace no es a un `.md` (externo, ancla, etc.).
 */
export function markdownHrefToRoute(href: string): string | null {
  const match = /^(?:\.\/)?([^/?#]+)\.md(#.*)?$/i.exec(href.trim())
  if (!match) return null
  const [, file, hash = ''] = match
  return file.toLowerCase() === 'readme' ? `/${hash}` : `/capitulo/${file}${hash}`
}

/** Renderiza Markdown (con tablas GFM). El estilo se aplica vía la clase `.markdown`. */
export function MarkdownView({ markdown }: { markdown: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children }) {
            const route = href ? markdownHrefToRoute(href) : null
            if (route) return <Link to={route}>{children}</Link>

            const isExternal = !!href && /^https?:\/\//i.test(href)
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            )
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  )
}
