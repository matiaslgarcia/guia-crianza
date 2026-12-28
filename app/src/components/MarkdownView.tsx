import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/** Renderiza Markdown (con tablas GFM). El estilo se aplica vía la clase `.markdown`. */
export function MarkdownView({ markdown }: { markdown: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  )
}
