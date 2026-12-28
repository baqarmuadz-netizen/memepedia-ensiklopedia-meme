'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Flame, HeartHandshake } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Meme } from '@/lib/types'
import { tr } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useI18n } from '../providers'

type Mode = 'gaul' | 'ortu'
const MODE_KEY = 'memepedia-mode'

export function MeaningModes({ meme }: { meme: Meme }) {
  const { t, lang } = useI18n()
  const [mode, setMode] = useState<Mode>('gaul')

  useEffect(() => {
    const stored = localStorage.getItem(MODE_KEY)
    if (stored === 'gaul' || stored === 'ortu') setMode(stored)
  }, [])

  function choose(next: Mode) {
    setMode(next)
    localStorage.setItem(MODE_KEY, next)
  }

  const options = [
    { value: 'gaul' as const, label: t.detail.modeGaul, icon: Flame },
    { value: 'ortu' as const, label: t.detail.modeOrtu, icon: HeartHandshake },
  ]

  return (
    <section aria-labelledby="meaning-title" className="flex flex-col gap-5 rounded-[1.75rem] border bg-card p-5 shadow-sm md:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="meaning-title" className="font-heading text-2xl font-extrabold">
          {t.detail.meaning}
        </h2>
        <div role="radiogroup" aria-label={t.detail.modeHint} className="relative flex rounded-full bg-muted p-1">
          {options.map((o) => {
            const active = mode === o.value
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => choose(o.value)}
                className={cn('relative isolate flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-colors', active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}
              >
                {active && <motion.span layoutId={`mode-${meme.id}`} className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                <o.icon className={cn('size-4', active && 'animate-pulse')} aria-hidden />
                {o.label}
              </button>
            )
          })}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={`${mode}-${lang}`}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.3 }}
          className={cn('text-lg leading-relaxed text-pretty', mode === 'gaul' ? 'font-semibold' : '')}
        >
          {tr(mode === 'gaul' ? meme.makna_gaul : meme.makna_ortu, lang)}
        </motion.p>
      </AnimatePresence>
    </section>
  )
}
