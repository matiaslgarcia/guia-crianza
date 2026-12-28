import { Link } from 'react-router-dom'

/** Página 404. */
export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md rounded-3xl bg-cream-100 p-8 text-center shadow-soft">
      <h1 className="font-display text-4xl font-extrabold text-terracotta-dark">404</h1>
      <p className="mt-3 text-warm-800">No encontramos esa página. Puede que el enlace haya cambiado.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
