import { parseISODate } from '../data/vaccines'

const MONTHS_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

/** Formatea una fecha ISO como "15/03/2024". Devuelve '' si es inválida. */
export function formatShortDate(iso: string | undefined): string {
  const date = parseISODate(iso ?? '')
  if (!date) return ''
  const day = String(date.getUTCDate()).padStart(2, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getUTCFullYear()}`
}

/** Formatea una fecha ISO como "15 mar 2024". Devuelve '' si es inválida. */
export function formatReadableDate(iso: string | undefined): string {
  const date = parseISODate(iso ?? '')
  if (!date) return ''
  const month = MONTHS_SHORT[date.getUTCMonth()]
  return `${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`
}
