import { useAppStore } from '../store/useAppStore'

/** Formulario con los datos del bebé (nombre, nacimiento y fecha probable de parto). */
export function BabyForm() {
  const baby = useAppStore((state) => state.baby)
  const setBaby = useAppStore((state) => state.setBaby)

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-semibold text-warm-900">Nombre del bebé</span>
        <input
          type="text"
          value={baby.name ?? ''}
          onChange={(event) => setBaby({ name: event.target.value })}
          placeholder="Por ejemplo, Emma"
          className="rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-warm-900 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-semibold text-warm-900">Fecha de nacimiento</span>
        <input
          type="date"
          value={baby.birthDate ?? ''}
          onChange={(event) => setBaby({ birthDate: event.target.value })}
          className="rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-warm-900 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-semibold text-warm-900">Fecha probable de parto</span>
        <input
          type="date"
          value={baby.dueDate ?? ''}
          onChange={(event) => setBaby({ dueDate: event.target.value })}
          className="rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-warm-900 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
        />
        <span className="text-xs text-warm-800/70">
          Si el bebé todavía no nació, usamos esta fecha para estimar.
        </span>
      </label>
    </div>
  )
}
