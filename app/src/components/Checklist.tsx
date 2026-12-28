import type { Checklist as ChecklistType, ChecklistItem } from '../data/checklists'
import { PRIORITY_LABELS } from '../data/checklists'
import { useAppStore } from '../store/useAppStore'
import { ProgressBar } from './ProgressBar'
import { cn } from '../lib/cn'

interface Group {
  name: string
  items: ChecklistItem[]
}

/** Agrupa los ítems por su campo `group`, conservando el orden de aparición. */
function groupItems(items: ChecklistItem[]): Group[] {
  const groups: Group[] = []
  for (const item of items) {
    const name = item.group ?? 'General'
    let group = groups.find((entry) => entry.name === name)
    if (!group) {
      group = { name, items: [] }
      groups.push(group)
    }
    group.items.push(item)
  }
  return groups
}

/** Checklist interactiva con progreso y botón de reinicio. */
export function Checklist({ checklist }: { checklist: ChecklistType }) {
  const checklists = useAppStore((state) => state.checklists)
  const toggleChecklistItem = useAppStore((state) => state.toggleChecklistItem)
  const resetChecklist = useAppStore((state) => state.resetChecklist)

  const total = checklist.items.length
  const completed = checklist.items.filter((item) => checklists[item.id]).length
  const groups = groupItems(checklist.items)

  return (
    <section className="rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-warm-900">{checklist.title}</h2>
          <p className="mt-1 max-w-prose text-sm text-warm-800/80">{checklist.description}</p>
        </div>
        <button
          type="button"
          onClick={() => resetChecklist(checklist.id)}
          className="rounded-full border border-terracotta/40 px-4 py-1.5 text-sm font-semibold text-terracotta-dark transition hover:bg-terracotta/10"
        >
          Reiniciar
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <ProgressBar value={completed} total={total} />
        <span className="shrink-0 text-sm font-semibold text-warm-800">
          {completed}/{total}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {groups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-sage-dark">{group.name}</h3>
            <ul className="space-y-1.5">
              {group.items.map((item) => {
                const checked = Boolean(checklists[item.id])
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 transition hover:bg-cream-100">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(item.id)}
                        className="mt-1 h-5 w-5 shrink-0 accent-terracotta"
                      />
                      <span className="flex-1">
                        <span className={cn('text-sm text-warm-900', checked && 'text-warm-800/50 line-through')}>
                          {item.label}
                        </span>
                        {item.priority ? (
                          <span
                            className={cn(
                              'ml-2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold',
                              item.priority === 'must' && 'bg-terracotta/15 text-terracotta-dark',
                              item.priority === 'nice' && 'bg-sage/20 text-sage-dark',
                              item.priority === 'later' && 'bg-cream-200 text-warm-800',
                            )}
                          >
                            {PRIORITY_LABELS[item.priority]}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
