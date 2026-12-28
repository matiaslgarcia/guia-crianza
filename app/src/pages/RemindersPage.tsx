import { useEffect, useMemo, useRef, useState } from 'react'
import { BabyForm } from '../components/BabyForm'
import { Callout } from '../components/Callout'
import { VaccineList } from '../components/VaccineList'
import { buildSchedule } from '../data/vaccines'
import { buildPendingVaccineMessage, notificationPermission, notify, requestNotificationPermission } from '../lib/notifications'
import { useAppStore } from '../store/useAppStore'

/** Página de recordatorios de vacunas. */
export function RemindersPage() {
  const baby = useAppStore((state) => state.baby)
  const vaccinesDone = useAppStore((state) => state.vaccinesDone)
  const notificationsEnabled = useAppStore((state) => state.notificationsEnabled)
  const setNotificationsEnabled = useAppStore((state) => state.setNotificationsEnabled)

  const [feedback, setFeedback] = useState('')
  const notifiedRef = useRef(false)

  // Si no hay fecha de nacimiento, estimamos con la fecha probable de parto.
  const referenceDate = baby.birthDate || baby.dueDate || ''
  const isEstimate = !baby.birthDate && Boolean(baby.dueDate)

  const schedule = useMemo(() => buildSchedule(referenceDate), [referenceDate])

  const overdueCount = schedule.filter((item) => !vaccinesDone[item.id] && item.status === 'overdue').length
  const dueCount = schedule.filter((item) => !vaccinesDone[item.id] && item.status === 'due').length

  // Al abrir la app, avisa una sola vez si hay vacunas atrasadas o próximas.
  useEffect(() => {
    if (notifiedRef.current) return
    if (!notificationsEnabled || schedule.length === 0) return
    const message = buildPendingVaccineMessage(schedule, vaccinesDone)
    if (message) {
      notify('Recordatorio de vacunas', message)
      notifiedRef.current = true
    }
  }, [notificationsEnabled, schedule, vaccinesDone])

  const handleEnableNotifications = async () => {
    if (!('Notification' in window)) {
      setFeedback('Este navegador no soporta notificaciones.')
      return
    }
    const granted = await requestNotificationPermission()
    setNotificationsEnabled(granted)
    setFeedback(granted ? 'Notificaciones activadas.' : 'No se pudo activar: el permiso fue denegado.')
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-warm-900">Recordatorios de vacunas</h1>
        <p className="mt-2 max-w-2xl text-warm-800">
          Calendario Nacional de Vacunación de Argentina (2026). Cargá los datos del bebé y marcá cada dosis
          cuando la apliques.
        </p>
      </header>

      <Callout tone="warning" title="Orientativo">
        Estas fechas son una estimación para ayudarte a no olvidarte. Confirmá siempre el esquema y los
        tiempos con tu pediatra o el vacunatorio.
      </Callout>

      <section className="rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft">
        <h2 className="mb-4 font-display text-xl font-bold text-warm-900">Datos del bebé</h2>
        <BabyForm />
      </section>

      <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft">
        <div className="flex-1">
          <h2 className="font-display text-xl font-bold text-warm-900">Notificaciones</h2>
          <p className="mt-1 text-sm text-warm-800/80">
            Estado: {notificationsEnabled ? 'activadas' : 'desactivadas'} · Permiso:{' '}
            {notificationPermission() === 'granted'
              ? 'concedido'
              : notificationPermission() === 'denied'
                ? 'denegado'
                : notificationPermission() === 'unsupported'
                  ? 'no soportado'
                  : 'sin decidir'}
          </p>
          {feedback ? <p className="mt-1 text-sm text-terracotta-dark">{feedback}</p> : null}
        </div>
        <button
          type="button"
          onClick={handleEnableNotifications}
          className="rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
        >
          Activar notificaciones
        </button>
      </section>

      {referenceDate === '' ? (
        <Callout tone="info">
          Cargá la fecha de nacimiento (o la fecha probable de parto) para ver los próximos vencimientos.
        </Callout>
      ) : (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {baby.name ? (
              <span className="rounded-full bg-cream-200 px-3 py-1 font-semibold text-warm-800">
                {baby.name}
              </span>
            ) : null}
            {isEstimate ? (
              <span className="rounded-full bg-sage/20 px-3 py-1 text-sage-dark">
                Fechas estimadas según fecha probable de parto
              </span>
            ) : null}
            <span className="rounded-full bg-terracotta/15 px-3 py-1 font-semibold text-terracotta-dark">
              {overdueCount} atrasada(s)
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-700">
              {dueCount} próxima(s)
            </span>
          </div>
          <VaccineList schedule={schedule} />
        </section>
      )}
    </div>
  )
}
