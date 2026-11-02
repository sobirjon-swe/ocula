import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'

import { ApiError } from '@/lib/api/client'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('h-4 w-4 animate-spin', className)} aria-hidden />
}

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div role="status" className="customer-loading ui-glass space-y-4 p-6 text-neutral-600">
      <div aria-hidden className="h-5 w-2/3 animate-pulse rounded-full bg-brand-100" />
      <div aria-hidden className="h-16 animate-pulse rounded-2xl bg-brand-100" />
      <Spinner />
      <span>{label}</span>
    </div>
  )
}

/**
 * Xato bloki. Matn backenddan keladi — u allaqachon kerakli tilda va
 * "nima qilish kerak" ohangida yozilgan (PROJECT.md §10).
 */
export function ErrorBlock({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const t = useT()

  const message =
    error instanceof ApiError ? error.message : error instanceof Error ? error.message : String(error)

  return (
    <div role="alert" className="rounded-3xl bg-red-50 p-5 text-sm text-red-800 ring-1 ring-red-200">
      <p>{message}</p>
      {onRetry !== undefined && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 min-h-11 rounded-xl bg-white px-4 font-semibold text-red-900"
        >
          {t('error.retry')}
        </button>
      )}
    </div>
  )
}

export function Badge({
  tone,
  children,
}: {
  tone: 'green' | 'amber' | 'red' | 'blue' | 'neutral'
  children: ReactNode
}) {
  const tones = {
    green: 'bg-green-50 text-green-700 ring-green-200',
    amber: 'bg-amber-50 text-amber-800 ring-amber-200',
    red: 'bg-red-50 text-red-700 ring-red-200',
    blue: 'bg-brand-50 text-brand-700 ring-brand-200',
    neutral: 'bg-neutral-100 text-neutral-700 ring-neutral-200',
  } as const

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        tones[tone],
      )}
    >
      {children}
    </span>
  )
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('ui-glass customer-card', className)}>{children}</div>
  )
}
