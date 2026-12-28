import type { ScheduledVaccine, VaccineStatus } from '../data/vaccines'
import { formatReadableDate } from '../lib/date'
import { useAppStore } from '../store/useAppStore'
import { cn } from '../lib/cn'

type EffectiveStatus = VaccineStatus

interface StatusGroup {
  key: 'overdue' | 'due' | 'upcoming' | 'done'
  label: string
  items: ScheduledVaccine[]
}

const STATUS_META: Record<EffectiveStatus, { label: string; className: string }> = {
  overdue: { label: 'Atrasada', className: 'bg-terracotta/15 text-terracotta-dark' },
  due: { label: 'Próxima', className: 'bg-amber-100 text-amber-700' },
  upcoming: { label: 'Más adelante', className: 'bg-sage/20 text-sage-dark' },
  done: { label: 'Aplicada', className: 'bg-sage/25 text-sage-dark' },
}

interface VaccineListProps {
  schedule: ScheduledVaccine[]
}

/** Lista de vacunas agrupadas por estado, con posibilidad de marcarlas como aplicadas. */
export function VaccineList({ schedule }: VaccineListProps) {
  const vaccinesDone = useAppStore((state) => state.vaccinesDone)
  const toggleVaccineDone = useAppStore((state) => state.toggleVaccineDone)

  const groups: StatusGroup[] = [
    { key: 'overdue', label: 'Atrasadas', items: [] },
    { key: 'due', label: 'Próximas (dentro de ~30 días)', items: [] },
    { key: 'upcoming', label: 'Más adelante', items: [] },
    { key: 'done', label: 'Aplicadas', items: [] },
  ]

  for (const item of schedule) {
    const status: EffectiveStatus = vaccinesDone[item.id] ? 'done' : item.status
    const group = groups.find((entry) => entry.key === status)
    if (group) group.items.push(item)
  }

  const visibleGroups = groups.filter((group) => group.items.length > 0)

  if (visibleGroups.length === 0) {
    return <p className="text-sm text-warm-800/70">No hay dosis para mostrar todavía.</p>
  }

  return (
    <div className="space-y-6">
      {visibleGroups.map((group) => (
        <div key={group.key}>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-warm-800/80">
            {group.label}
            <span className="rounded-full bg-cream-200 px-2 py-0.5 text-xs font-semibold text-warm-800">
              {group.items.length}
            </span>
          </h3>
          <ul className="space-y-2">
            {group.items.map((item) => {
              const done = Boolean(vaccinesDone[item.id])
              const meta = STATUS_META[done ? 'done' : item.status]
              return (
                <li
                  key={item.id}
                  className={cn(
                    'rounded-2xl border border-cream-300 bg-white/70 p-4 shadow-soft transition',
                    done && 'opacity-70',
                  )}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleVaccineDone(item.id)}
                      aria-label={`Marcar como aplicada: ${item.ageLabel}`}
                      className="mt-1 h-5 w-5 shrink-0 accent-terracotta"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-warm-900">{item.ageLabel}</span>
                        <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold', meta.className)}>
                          {meta.label}
                        </span>
                        {item.dueDate ? (
                          <span className="text-xs text-warm-800/70">
                            Fecha estimada: {formatReadableDate(item.dueDate)}
                          </span>
                        ) : null}
                      </div>
                      <p className={cn('mt-1 text-sm text-warm-800', done && 'line-through')}>
                        {item.vaccines.join(' · ')}
                      </p>
                      {item.note ? (
                        <p className="mt-1 text-xs italic text-warm-800/70">{item.note}</p>
                      ) : null}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
