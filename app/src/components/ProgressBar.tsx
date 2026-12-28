import { cn } from '../lib/cn'

interface ProgressBarProps {
  value: number
  total: number
  className?: string
}

/** Barra de progreso simple con estilo cálido. */
export function ProgressBar({ value, total, className }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0

  return (
    <div
      className={cn('h-2.5 w-full overflow-hidden rounded-full bg-cream-200', className)}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-terracotta transition-all duration-300"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
