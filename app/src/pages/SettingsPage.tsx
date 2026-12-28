import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BabyForm } from '../components/BabyForm'
import { Callout } from '../components/Callout'
import { notificationPermission, requestNotificationPermission } from '../lib/notifications'
import { useAppStore } from '../store/useAppStore'

/** Página de ajustes: datos del bebé y permiso de notificaciones. */
export function SettingsPage() {
  const notificationsEnabled = useAppStore((state) => state.notificationsEnabled)
  const setNotificationsEnabled = useAppStore((state) => state.setNotificationsEnabled)
  const [feedback, setFeedback] = useState('')

  const handleToggle = async () => {
    if (notificationsEnabled) {
      setNotificationsEnabled(false)
      setFeedback('Notificaciones desactivadas en la app.')
      return
    }
    const granted = await requestNotificationPermission()
    setNotificationsEnabled(granted)
    setFeedback(granted ? 'Notificaciones activadas.' : 'El permiso fue denegado por el navegador.')
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-warm-900">Ajustes</h1>
        <p className="mt-2 max-w-2xl text-warm-800">
          Guardá los datos del bebé y gestioná las notificaciones. Todo se guarda en este dispositivo.
        </p>
      </header>

      <section className="rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft">
        <h2 className="mb-4 font-display text-xl font-bold text-warm-900">Datos del bebé</h2>
        <BabyForm />
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cream-300 bg-white/70 p-5 shadow-soft">
        <div>
          <h2 className="font-display text-xl font-bold text-warm-900">Notificaciones</h2>
          <p className="mt-1 text-sm text-warm-800/80">
            Permiso del navegador:{' '}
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
          onClick={handleToggle}
          className="rounded-full border border-terracotta/50 px-5 py-2 text-sm font-semibold text-terracotta-dark transition hover:bg-terracotta/10"
        >
          {notificationsEnabled ? 'Desactivar' : 'Activar notificaciones'}
        </button>
      </section>

      <Callout tone="info">
        ¿Buscás el calendario de vacunas? Está en{' '}
        <Link to="/recordatorios" className="font-semibold text-terracotta-dark underline">
          Recordatorios
        </Link>
        .
      </Callout>
    </div>
  )
}
