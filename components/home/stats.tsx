'use client'

import { memes } from '@/data/memes'
import { CATEGORIES, GENRES } from '@/lib/taxonomy'
import { AnimatedCounter, StaggerItem, StaggerList } from '../motion'
import { useI18n } from '../providers'

export function Stats() {
  const { t } = useI18n()
  const years = memes.map((m) => m.tahun)
  const items = [
    { value: memes.length, label: t.stats.memes },
    { value: CATEGORIES.length, label: t.stats.categories },
    { value: GENRES.length, label: t.stats.genres },
    { value: Math.max(...years) - Math.min(...years) + 1, label: t.stats.years },
  ]

  return (
    <section aria-label="Statistik" className="mx-auto max-w-6xl px-4 md:px-6">
      <StaggerList className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((s) => (
          <StaggerItem key={s.label} className="flex flex-col gap-1 rounded-3xl border bg-card p-5 shadow-sm">
            <AnimatedCounter value={s.value} className="font-heading text-4xl font-extrabold text-primary md:text-5xl" />
            <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  )
}
