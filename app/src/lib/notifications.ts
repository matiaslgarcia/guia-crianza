import type { ScheduledVaccine } from '../data/vaccines'

/** Indica si el navegador soporta la Notification API. */
export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window
}

/** Devuelve el permiso actual ('unsupported' si no hay soporte). */
export function notificationPermission(): NotificationPermission | 'unsupported' {
  if (!notificationsSupported()) return 'unsupported'
  return Notification.permission
}

/** Pide permiso para las notificaciones. Devuelve true si quedó concedido. */
export async function requestNotificationPermission(): Promise<boolean> {
  if (!notificationsSupported()) return false
  if (Notification.permission === 'granted') return true
  if (Notification.permission === 'denied') return false
  const result = await Notification.requestPermission()
  return result === 'granted'
}

/** Muestra una notificación local si hay permiso. Devuelve si se pudo mostrar. */
export function notify(title: string, body: string): boolean {
  if (!notificationsSupported() || Notification.permission !== 'granted') return false
  new Notification(title, { body, icon: '/icon.svg' })
  return true
}

/**
 * Arma el mensaje de aviso de vacunas pendientes (atrasadas o próximas).
 * Devuelve null si no hay nada pendiente.
 */
export function buildPendingVaccineMessage(
  schedule: ScheduledVaccine[],
  done: Record<string, boolean>,
): string | null {
  const overdue = schedule.filter((item) => !done[item.id] && item.status === 'overdue')
  const due = schedule.filter((item) => !done[item.id] && item.status === 'due')
  if (overdue.length === 0 && due.length === 0) return null

  const parts: string[] = []
  if (overdue.length > 0) parts.push(`${overdue.length} atrasada(s)`)
  if (due.length > 0) parts.push(`${due.length} próxima(s)`)
  return `Tenés ${parts.join(' y ')} según el calendario. Confirmá con tu pediatra.`
}
