import { Link } from 'react-router-dom'
import { Checklist } from '../components/Checklist'
import { Callout } from '../components/Callout'
import { CHECKLISTS } from '../data/checklists'

/** Página con las checklists interactivas. */
export function ChecklistsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-warm-900">Checklists</h1>
        <p className="mt-2 max-w-2xl text-warm-800">
          Repasá la seguridad de la casa y prepará lo esencial. El progreso se guarda solo, en este
          dispositivo.
        </p>
      </header>

      <Callout tone="info">
        Inspiradas en los capítulos{' '}
        <Link to="/capitulo/21-seguridad-del-hogar-y-bebe" className="font-semibold text-terracotta-dark underline">
          21 — Seguridad del hogar
        </Link>{' '}
        y{' '}
        <Link to="/capitulo/27-presupuesto-y-compras" className="font-semibold text-terracotta-dark underline">
          27 — Presupuesto y compras
        </Link>
        .
      </Callout>

      <div className="space-y-8">
        {CHECKLISTS.map((checklist) => (
          <Checklist key={checklist.id} checklist={checklist} />
        ))}
      </div>
    </div>
  )
}
