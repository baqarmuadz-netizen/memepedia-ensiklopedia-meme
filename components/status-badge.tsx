'use client'

import type { MemeStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useI18n } from './providers'

const DOT: Record<MemeStatus, string> = {
  aktif: 'bg-primary',
  bangkit: 'bg-pop',
  klasik: 'bg-highlight',
  redup: 'bg-muted-foreground',
}

export function StatusBadge({ status, className }: { status: MemeStatus; className?: string }) {
  const { t } = useI18n()
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground', className)}>
      <span className={cn('relative flex size-2 rounded-full', DOT[status])}>
        {status === 'aktif' && <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />}
      </span>
      {t.status[status]}
    </span>
  )
}
