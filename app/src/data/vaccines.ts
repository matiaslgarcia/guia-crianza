// Calendario Nacional de Vacunación de ARGENTINA 2026 (datos orientativos).
// AVISO: esta información es orientativa y educativa. Las fechas y esquemas
// pueden variar según la jurisdicción, el centro de salud y las condiciones
// del bebé. Confirmá SIEMPRE cada dosis con tu pediatra o vacunatorio.

export type VaccineStatus = 'done' | 'due' | 'overdue' | 'upcoming'

export interface VaccineDefinition {
  /** Identificador estable de la dosis/grupo. */
  id: string
  /** Edad recomendada expresada en meses desde el nacimiento. */
  months: number
  /** Etiqueta legible de la edad (por ejemplo, "2 meses"). */
  ageLabel: string
  /** Vacunas correspondientes a esa edad. */
  vaccines: string[]
  /** Aclaración opcional sobre la aplicación. */
  note?: string
}

export interface ScheduledVaccine extends VaccineDefinition {
  /** Fecha de vencimiento estimada, en formato ISO (yyyy-mm-dd). */
  dueDate: string
  /** Estado según la fecha de hoy (sin contar si ya fue marcada como aplicada). */
  status: VaccineStatus
}

const DAY_MS = 24 * 60 * 60 * 1000
/** Días de anticipación con los que avisamos que una dosis está por vencer. */
const DUE_WINDOW_DAYS = 30
/** Días de gracia después del vencimiento para seguir mostrándola como "próxima". */
const OVERDUE_WINDOW_DAYS = 30

function pad2(value: number): string {
  return value < 10 ? `0${value}` : String(value)
}

/** Convierte un Date (UTC) a string ISO de fecha (yyyy-mm-dd). */
export function toISODate(date: Date): string {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`
}

/** Parsea una fecha ISO (yyyy-mm-dd) a un Date en UTC. Devuelve null si es inválida. */
export function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec((iso ?? '').trim())
  if (!match) return null
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  return Number.isNaN(date.getTime()) ? null : date
}

/** Suma meses a una fecha ISO, ajustando al último día del mes cuando hace falta. */
export function addMonths(iso: string, months: number): string | null {
  const date = parseISODate(iso)
  if (!date) return null
  const year = date.getUTCFullYear()
  const targetMonth = date.getUTCMonth() + months
  const day = date.getUTCDate()
  const lastDayOfMonth = new Date(Date.UTC(year, targetMonth + 1, 0)).getUTCDate()
  return toISODate(new Date(Date.UTC(year, targetMonth, Math.min(day, lastDayOfMonth))))
}

/** Días entre dos fechas ISO (positivo si "to" es posterior a "from"). */
export function daysBetween(fromISO: string, toISO: string): number {
  const from = parseISODate(fromISO)
  const to = parseISODate(toISO)
  if (!from || !to) return Number.NaN
  return Math.round((to.getTime() - from.getTime()) / DAY_MS)
}

export const VACCINE_SCHEDULE: VaccineDefinition[] = [
  {
    id: 'rn',
    months: 0,
    ageLabel: 'Recién nacido',
    vaccines: [
      'BCG (única dosis, antes de egresar de la maternidad)',
      'Hepatitis B (dosis neonatal, primeras 12 h)',
    ],
  },
  {
    id: '2m',
    months: 2,
    ageLabel: '2 meses',
    vaccines: ['Neumococo conjugada 1ª', 'Quíntuple/Pentavalente 1ª', 'IPV 1ª', 'Rotavirus 1ª'],
    note: 'La 1ª dosis de Rotavirus debe darse antes de las 14 semanas y 6 días.',
  },
  {
    id: '3m',
    months: 3,
    ageLabel: '3 meses',
    vaccines: ['Meningococo ACYW 1ª'],
  },
  {
    id: '4m',
    months: 4,
    ageLabel: '4 meses',
    vaccines: ['Neumococo conjugada 2ª', 'Quíntuple/Pentavalente 2ª', 'IPV 2ª', 'Rotavirus 2ª'],
    note: 'La 2ª dosis de Rotavirus debe darse antes de las 24 semanas.',
  },
  {
    id: '5m',
    months: 5,
    ageLabel: '5 meses',
    vaccines: ['Meningococo ACYW 2ª'],
  },
  {
    id: '6m',
    months: 6,
    ageLabel: '6 meses',
    vaccines: ['Quíntuple/Pentavalente 3ª', 'IPV 3ª', 'Antigripal (anual de 6 a 24 meses)'],
    note: 'La antigripal de 6 a 24 meses son 2 dosis separadas por al menos 4 semanas.',
  },
  {
    id: '12m',
    months: 12,
    ageLabel: '12 meses',
    vaccines: ['Neumococo conjugada refuerzo', 'Hepatitis A única dosis', 'Triple Viral 1ª'],
  },
  {
    id: '15m',
    months: 15,
    ageLabel: '15 meses',
    vaccines: ['Meningococo ACYW refuerzo', 'Varicela 1ª'],
  },
  {
    id: '15-18m',
    months: 15,
    ageLabel: '15 a 18 meses',
    vaccines: ['Quíntuple 1º refuerzo', 'Triple Viral 2ª dosis'],
    note: 'Quíntuple 1º refuerzo y Triple Viral 2ª dosis (para nacidos desde julio de 2024) entre los 15 y 18 meses.',
  },
  {
    id: '18m',
    months: 18,
    ageLabel: '18 meses',
    vaccines: ['Fiebre Amarilla 1ª'],
    note: 'Solo para quienes viven o viajan a zonas de riesgo.',
  },
  {
    id: '60m',
    months: 60,
    ageLabel: '5 años (60 meses)',
    vaccines: [
      'IPV refuerzo',
      'Triple Viral 2ª (nacidos antes de julio de 2024)',
      'Varicela 2ª',
      'Triple Bacteriana Celular 2º refuerzo',
    ],
  },
  {
    id: '132m',
    months: 132,
    ageLabel: '11 años (132 meses)',
    vaccines: [
      'Meningococo ACYW única',
      'Triple Bacteriana Acelular refuerzo',
      'VPH única (varones y mujeres)',
      'Fiebre Amarilla refuerzo',
    ],
    note: 'La Fiebre Amarilla es refuerzo solo en zonas de riesgo.',
  },
  {
    id: '180m',
    months: 180,
    ageLabel: '15 años (180 meses)',
    vaccines: ['Fiebre Hemorrágica Argentina única'],
    note: 'Solo en zonas de riesgo.',
  },
]

/**
 * Calcula el cronograma de vacunas para un bebé.
 *
 * @param birthDateISO Fecha de nacimiento en formato ISO (yyyy-mm-dd). Si es
 *   vacía o inválida, devuelve un arreglo vacío ("caso sin fecha").
 * @param todayISO Fecha de referencia en formato ISO. Por defecto, la fecha de hoy.
 * @returns Copia de cada dosis con `dueDate` (ISO) y `status`:
 *   - `overdue`: venció hace más de ~30 días.
 *   - `due`: vence dentro de los próximos ~30 días (o venció hace pocos días).
 *   - `upcoming`: todavía falta más de ~30 días.
 *
 * Es orientativo: el estado `done` se resuelve aparte, según las dosis marcadas
 * como aplicadas por el usuario. Siempre hay que confirmar con el pediatra.
 */
export function buildSchedule(birthDateISO: string, todayISO?: string): ScheduledVaccine[] {
  const birth = parseISODate(birthDateISO)
  if (!birth) return []

  const today = todayISO ? parseISODate(todayISO) : parseISODate(toISODate(new Date()))
  if (!today) return []
  const todayStr = toISODate(today)

  return VACCINE_SCHEDULE.map((item) => {
    const dueDate = addMonths(birthDateISO, item.months) ?? ''
    const diff = dueDate ? daysBetween(todayStr, dueDate) : Number.NaN

    let status: VaccineStatus = 'upcoming'
    if (!Number.isNaN(diff)) {
      if (diff < -OVERDUE_WINDOW_DAYS) status = 'overdue'
      else if (diff <= DUE_WINDOW_DAYS) status = 'due'
      else status = 'upcoming'
    }

    return { ...item, dueDate, status }
  })
}
