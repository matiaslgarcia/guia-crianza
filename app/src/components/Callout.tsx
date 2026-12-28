import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

interface CalloutProps {
  children: ReactNode
  title?: string
  tone?: 'info' | 'warning' | 'success'
  className?: string
}

const TONES: Record<NonNullable<CalloutProps['tone']>, string> = {
  info: 'border-sage/40 bg-sage/10',
  warning: 'border-terracotta/40 bg-terracotta/10',
  success: 'border-sage/50 bg-sage/15',
}

/** Caja destacada para avisos y notas importantes. */
export function Callout({ children, title, tone = 'info', className }: CalloutProps) {
  return (
    <div className={cn('rounded-2xl border p-4 text-warm-800', TONES[tone], className)}>
      {title ? <p className="mb-1 font-bold text-warm-900">{title}</p> : null}
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  )
}
