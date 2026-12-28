'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { memes } from '@/data/memes'
import { getTrending } from '@/lib/memes'
import { CATEGORIES, GENRES } from '@/lib/taxonomy'
import { tr } from '@/lib/types'
import { MemeCard } from '../meme-card'
import { Reveal, StaggerItem, StaggerList } from '../motion'
import { useI18n } from '../providers'
import { SectionHeading } from '../section-heading'
import { CATEGORY_ICONS, GENRE_ICONS, TILE_TONES } from '../taxonomy-icons'

export function TrendingSection() {
  const { t } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title={t.home.trending} desc={t.home.trendingDesc} href="/timeline" linkLabel={t.common.viewAll} />
      <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {getTrending(6).map((m, i) => (
          <StaggerItem key={m.id}>
            <MemeCard meme={m} priority={i < 3} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  )
}

export function CategoriesSection() {
  const { t, lang } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title={t.home.categories} desc={t.home.categoriesDesc} href="/kategori" linkLabel={t.common.viewAll} />
      <StaggerList className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {CATEGORIES.map((c, i) => {
          const Icon = CATEGORY_ICONS[c.slug]
          const count = memes.filter((m) => m.kategori.includes(c.slug)).length
          return (
            <StaggerItem key={c.slug}>
              <Link
                href={`/kategori/${c.slug}`}
                className="group flex h-full flex-col gap-3 rounded-3xl border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg md:flex-row md:items-center md:p-5"
              >
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${TILE_TONES[i % 3]}`}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-heading text-lg font-bold">{tr(c.label, lang)}</span>
                  <span className="text-xs text-muted-foreground">
                    {count} {t.common.memes}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          )
        })}
      </StaggerList>
    </section>
  )
}

export function GenresSection() {
  const { t, lang } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title={t.home.genres} desc={t.home.genresDesc} href="/genre" linkLabel={t.common.viewAll} />
      <Reveal>
        <ul className="flex flex-wrap gap-2.5">
          {GENRES.map((g, i) => {
            const Icon = GENRE_ICONS[g.slug]
            return (
              <motion.li
                key={g.slug}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, type: 'spring', stiffness: 300, damping: 18 }}
              >
                <Link
                  href={`/genre/${g.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border-2 bg-card px-4 py-2.5 font-semibold transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_4px_0_0_var(--foreground)] active:translate-y-0.5 active:shadow-none"
                >
                  <Icon className="size-4 text-primary transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" aria-hidden />
                  {tr(g.label, lang)}
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}

export function TimelineCta() {
  const { t } = useI18n()
  const years = [...new Set(memes.map((m) => m.tahun))].sort()
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-xl flex-col gap-3">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-5xl">{t.home.timelineTitle}</h2>
              <p className="leading-relaxed opacity-90">{t.home.timelineDesc}</p>
            </div>
            <Link
              href="/timeline"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-highlight px-6 py-3 font-bold text-highlight-foreground transition-transform hover:scale-105 active:scale-95"
            >
              {t.home.timelineCta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <ol className="mt-10 flex items-center gap-2 overflow-x-auto pb-1" aria-label="Tahun">
            {years.map((y, i) => (
              <motion.li
                key={y}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-2"
              >
                <span className="rounded-full border border-primary-foreground/30 px-3 py-1 font-heading text-sm font-bold">{y}</span>
                {i < years.length - 1 && <span className="h-px w-6 bg-primary-foreground/40" aria-hidden />}
              </motion.li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
