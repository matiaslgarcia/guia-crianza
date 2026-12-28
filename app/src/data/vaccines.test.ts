import { addMonths, buildSchedule } from './vaccines'

describe('buildSchedule', () => {
  it('devuelve un arreglo vacío si no hay fecha de nacimiento', () => {
    expect(buildSchedule('', '2026-01-01')).toEqual([])
  })

  it('devuelve un arreglo vacío si la fecha es inválida', () => {
    expect(buildSchedule('no-es-una-fecha')).toEqual([])
  })

  it('calcula vencimientos y estados con una fecha conocida (happy path)', () => {
    const schedule = buildSchedule('2024-01-15', '2024-03-20')
    const byId = Object.fromEntries(schedule.map((item) => [item.id, item]))

    // Recién nacido: venció hace ~65 días => atrasada.
    expect(byId['rn']).toMatchObject({ dueDate: '2024-01-15', status: 'overdue' })

    // 2 meses: venció hace 5 días => próxima (dentro de la ventana de ~30 días).
    expect(byId['2m']).toMatchObject({ dueDate: '2024-03-15', status: 'due' })

    // 3 meses: vence en 26 días => próxima.
    expect(byId['3m']).toMatchObject({ dueDate: '2024-04-15', status: 'due' })

    // 4 meses: falta más de un mes => más adelante.
    expect(byId['4m']).toMatchObject({ dueDate: '2024-05-15', status: 'upcoming' })
  })

  it('marca todo como "más adelante" si el bebé todavía no nació', () => {
    const schedule = buildSchedule('2030-01-01', '2029-01-01')
    expect(schedule.length).toBeGreaterThan(0)
    expect(schedule.every((item) => item.status === 'upcoming')).toBe(true)
  })
})

describe('addMonths', () => {
  it('ajusta al último día del mes cuando hace falta (borde: enero 31 + 1 mes)', () => {
    // 2024 es bisiesto: el 31 de enero + 1 mes cae en el 29 de febrero.
    expect(addMonths('2024-01-31', 1)).toBe('2024-02-29')
  })

  it('devuelve null con una fecha inválida', () => {
    expect(addMonths('', 3)).toBeNull()
  })
})
