'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Shuffle } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { memes } from '@/data/memes'
import { tr } from '@/lib/types'
import { MemeImage } from '../meme-image'
import { Reveal } from '../motion'
import { useI18n } from '../providers'
import { StatusBadge } from '../status-badge'

function dayIndex() {
  const now = new Date()
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000)
  return day % memes.length
}

export function MemeOfTheDay() {
  const { t, lang } = useI18n()
  const [index, setIndex] = useState<number | null>(null)
  const [spins, setSpins] = useState(0)

  // Date-based pick happens on the client so the server render never mismatches the visitor's day.
  useEffect(() => setIndex(dayIndex()), [])

  function shuffle() {
    setSpins((s) => s + 1)
    setIndex((current) => {
      let next = Math.floor(Math.random() * memes.length)
      if (next === current) next = (next + 1) % memes.length
      return next
    })
  }

  const meme = index === null ? null : memes[index]

  return (
    <section aria-labelledby="motd-title" className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-foreground/90 bg-card shadow-[8px_8px_0_0_var(--primary)] dark:border-border">
          <div className="flex items-center justify-between gap-3 border-b-2 border-foreground/90 bg-highlight px-5 py-3 text-highlight-foreground dark:border-border">
            <h2 id="motd-title" className="flex items-center gap-2 font-heading text-lg font-extrabold">
              <CalendarDays className="size-5" aria-hidden />
              {t.home.motd}
            </h2>
            <motion.button
              type="button"
              onClick={shuffle}
              whileTap={{ scale: 0.92 }}
              className="flex items-center gap-2 rounded-full bg-foreground px-4 py-1.5 text-sm font-bold text-background"
            >
              <motion.span animate={{ rotate: spins * 360 }} transition={{ duration: 0.6, ease: 'easeInOut' }} className="flex">
                <Shuffle className="size-4" aria-hidden />
              </motion.span>
              {t.home.shuffle}
            </motion.button>
          </div>

          {!meme ? (
            <div className="grid gap-6 p-5 md:grid-cols-2 md:p-8" aria-hidden>
              <div className="shimmer aspect-[4/3] rounded-2xl" />
              <div className="flex flex-col gap-4">
                <div className="shimmer h-10 w-2/3 rounded-xl" />
                <div className="shimmer h-4 w-full rounded-lg" />
                <div className="shimmer h-4 w-5/6 rounded-lg" />
                <div className="shimmer h-4 w-3/4 rounded-lg" />
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={meme.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
                className="grid gap-6 p-5 md:grid-cols-2 md:items-center md:p-8"
              >
                <MemeImage src={meme.gambar_url} alt={tr(meme.arsip_teks, lang)} className="aspect-[4/3] rounded-2xl" sizes="(min-width: 768px) 50vw, 100vw" />
                <div className="flex flex-col gap-4">
                  <p className="text-sm font-medium text-muted-foreground">{t.home.motdDesc}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">{meme.nama}</h3>
                    <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">{meme.tahun}</span>
                  </div>
                  <StatusBadge status={meme.status} />
                  <p className="leading-relaxed text-pretty">{tr(meme.asal_usul, lang)}</p>
                  <Link
                    href={`/meme/${meme.id}`}
                    className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-[0_4px_0_0_color-mix(in_oklch,var(--primary),black_30%)] transition-all hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
                  >
                    {t.home.read}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </Reveal>
    </section>
  )
}
