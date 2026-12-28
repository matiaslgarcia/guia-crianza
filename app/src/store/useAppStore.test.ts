import { beforeEach } from 'vitest'
import { useAppStore } from './useAppStore'

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({ checklists: {}, vaccinesDone: {}, baby: {}, notificationsEnabled: false })
  })

  it('alterna ítems de checklist y reinicia por prefijo', () => {
    const store = useAppStore.getState()

    store.toggleChecklistItem('seguridad-hogar:enchufes')
    store.toggleChecklistItem('compras-preparacion:cuna')
    expect(useAppStore.getState().checklists['seguridad-hogar:enchufes']).toBe(true)
    expect(useAppStore.getState().checklists['compras-preparacion:cuna']).toBe(true)

    useAppStore.getState().resetChecklist('seguridad-hogar')
    expect(useAppStore.getState().checklists['seguridad-hogar:enchufes']).toBeUndefined()
    expect(useAppStore.getState().checklists['compras-preparacion:cuna']).toBe(true)
  })

  it('guarda datos del bebé de forma incremental', () => {
    useAppStore.getState().setBaby({ name: 'Emma' })
    useAppStore.getState().setBaby({ birthDate: '2024-01-15' })

    expect(useAppStore.getState().baby).toEqual({ name: 'Emma', birthDate: '2024-01-15' })
  })

  it('alterna el estado de una vacuna', () => {
    useAppStore.getState().toggleVaccineDone('2m')
    expect(useAppStore.getState().vaccinesDone['2m']).toBe(true)
    useAppStore.getState().toggleVaccineDone('2m')
    expect(useAppStore.getState().vaccinesDone['2m']).toBe(false)
  })
})
