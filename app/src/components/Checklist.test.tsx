import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach } from 'vitest'
import { Checklist } from './Checklist'
import type { Checklist as ChecklistType } from '../data/checklists'
import { useAppStore } from '../store/useAppStore'

const demoChecklist: ChecklistType = {
  id: 'demo',
  title: 'Checklist de prueba',
  description: 'Descripción de prueba.',
  items: [
    { id: 'demo:a', label: 'Ítem A', group: 'Grupo 1' },
    { id: 'demo:b', label: 'Ítem B', group: 'Grupo 1' },
  ],
}

describe('Checklist', () => {
  beforeEach(() => {
    useAppStore.setState({ checklists: {} })
  })

  it('renderiza los ítems y actualiza el estado al tildar', async () => {
    const user = userEvent.setup()
    render(<Checklist checklist={demoChecklist} />)

    expect(screen.getByText('Ítem A')).toBeInTheDocument()
    expect(screen.getByText('0/2')).toBeInTheDocument()

    await user.click(screen.getByLabelText('Ítem A'))

    expect(useAppStore.getState().checklists['demo:a']).toBe(true)
    expect(screen.getByText('1/2')).toBeInTheDocument()
  })

  it('reinicia el progreso de la checklist', async () => {
    const user = userEvent.setup()
    useAppStore.setState({ checklists: { 'demo:a': true, 'demo:b': true } })
    render(<Checklist checklist={demoChecklist} />)

    expect(screen.getByText('2/2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reiniciar' }))

    expect(useAppStore.getState().checklists['demo:a']).toBeUndefined()
    expect(screen.getByText('0/2')).toBeInTheDocument()
  })
})
