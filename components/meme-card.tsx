'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { getGenre } from '@/lib/taxonomy'
import type { Meme } from '@/lib/types'
import { tr } from '@/lib/types'
import { MemeImage } from './meme-image'
import { useI18n } from './providers'
import { StatusBadge } from './status-badge'

export function MemeCard({ meme, priority }: { meme: Meme; priority?: boolean }) {
  const { lang } = useI18n()

  return (
    <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 320, damping: 22 }} className="h-full">
      <Link
        href={`/meme/${meme.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm ring-0 ring-primary/0 transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-[0_18px_40px_-16px_color-mix(in_oklch,var(--primary)_45%,transparent)] hover:ring-4 hover:ring-primary/10 focus-visible:ring-4 focus-visible:ring-primary/40"
      >
        <MemeImage src={meme.gambar_url} alt={tr(meme.arsip_teks, lang)} className="aspect-[4/3]" priority={priority} />
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-xl font-bold leading-tight text-balance">{meme.nama}</h3>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{tr(meme.makna_ortu, lang)}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            <span className="rounded-full bg-highlight px-2.5 py-0.5 text-xs font-bold text-highlight-foreground">{meme.tahun}</span>
            {meme.genre.slice(0, 2).map((g) => (
              <span key={g} className="rounded-full border px-2.5 py-0.5 text-xs font-medium">
                {tr(getGenre(g)!.label, lang)}
              </span>
            ))}
            <StatusBadge status={meme.status} className="ml-auto" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function MemeCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border bg-card" aria-hidden>
      <div className="shimmer aspect-[4/3]" />
      <div className="flex flex-col gap-3 p-5">
        <div className="shimmer h-6 w-2/3 rounded-lg" />
        <div className="shimmer h-4 w-full rounded-lg" />
        <div className="shimmer h-4 w-4/5 rounded-lg" />
        <div className="flex gap-2 pt-1">
          <div className="shimmer h-5 w-12 rounded-full" />
          <div className="shimmer h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  )
}
