import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface BabyInfo {
  name?: string
  /** Fecha de nacimiento en formato ISO (yyyy-mm-dd). */
  birthDate?: string
  /** Fecha probable de parto en formato ISO (yyyy-mm-dd), usada para estimar. */
  dueDate?: string
}

interface AppState {
  /** Estado de tildes de las checklists, indexado por id de ítem. */
  checklists: Record<string, boolean>
  /** Dosis marcadas como aplicadas, indexadas por id de vacuna. */
  vaccinesDone: Record<string, boolean>
  /** Datos del bebé. */
  baby: BabyInfo
  /** Si el usuario habilitó las notificaciones. */
  notificationsEnabled: boolean

  toggleChecklistItem: (itemId: string) => void
  resetChecklist: (checklistId: string) => void
  toggleVaccineDone: (vaccineId: string) => void
  setBaby: (baby: Partial<BabyInfo>) => void
  setNotificationsEnabled: (enabled: boolean) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      checklists: {},
      vaccinesDone: {},
      baby: {},
      notificationsEnabled: false,

      toggleChecklistItem: (itemId) =>
        set((state) => ({
          checklists: { ...state.checklists, [itemId]: !state.checklists[itemId] },
        })),

      resetChecklist: (checklistId) =>
        set((state) => {
          const prefix = `${checklistId}:`
          const rest = Object.fromEntries(
            Object.entries(state.checklists).filter(([key]) => !key.startsWith(prefix)),
          )
          return { checklists: rest }
        }),

      toggleVaccineDone: (vaccineId) =>
        set((state) => ({
          vaccinesDone: { ...state.vaccinesDone, [vaccineId]: !state.vaccinesDone[vaccineId] },
        })),

      setBaby: (baby) => set((state) => ({ baby: { ...state.baby, ...baby } })),

      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
    }),
    { name: 'guia-crianza-app' },
  ),
)
