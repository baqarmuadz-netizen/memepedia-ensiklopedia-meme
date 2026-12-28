'use client'

import { ImageOff } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { isPlaceholder } from '@/lib/memes'
import { cn } from '@/lib/utils'
import { useI18n } from './providers'

export function MemeImage({
  src,
  alt,
  className,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  priority,
  fit = 'cover',
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  fit?: 'cover' | 'contain'
}) {
  const { t } = useI18n()
  const [loaded, setLoaded] = useState(false)
  const placeholder = isPlaceholder(src)

  return (
    <div className={cn('relative overflow-hidden bg-muted', className)}>
      {!loaded && <div className="shimmer absolute inset-0" aria-hidden />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={cn(
          'transition-all duration-700 ease-out',
          fit === 'cover' ? 'object-cover' : 'object-contain',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-sm',
          placeholder && 'opacity-40',
        )}
      />
      {placeholder && (
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
          <ImageOff className="size-3.5" aria-hidden />
          {t.common.imageSoon}
        </span>
      )}
    </div>
  )
}
