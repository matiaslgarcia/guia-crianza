import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

interface SearchBoxProps {
  autoFocus?: boolean
  initialValue?: string
}

/** Campo de búsqueda que navega a la página de resultados. */
export function SearchBox({ autoFocus, initialValue = '' }: SearchBoxProps) {
  const [query, setQuery] = useState(initialValue)
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const clean = query.trim()
    if (!clean) return
    navigate(`/buscar?q=${encodeURIComponent(clean)}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center gap-2" role="search">
      <input
        type="search"
        value={query}
        autoFocus={autoFocus}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar en la guía..."
        aria-label="Buscar en la guía"
        className="w-full rounded-full border border-cream-300 bg-white/80 px-4 py-2 text-sm text-warm-900 placeholder:text-warm-800/50 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
      >
        Buscar
      </button>
    </form>
  )
}
