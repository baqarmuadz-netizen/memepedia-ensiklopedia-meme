'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { memes } from '@/data/memes'
import { CATEGORIES, GENRES, getCategory, getGenre } from '@/lib/taxonomy'
import { tr } from '@/lib/types'
import { MemeCard } from './meme-card'
import { StaggerItem, StaggerList } from './motion'
import { useI18n } from './providers'
import { SectionHeading } from './section-heading'
import { CATEGORY_ICONS, GENRE_ICONS, TILE_TONES } from './taxonomy-icons'

export function TaxonomyIndex({ type }: { type: 'kategori' | 'genre' }) {
  const { t, lang } = useI18n()
  const isCat = type === 'kategori'
  const items = isCat ? CATEGORIES : GENRES

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <SectionHeading as="h1" title={isCat ? t.taxonomy.categoriesTitle : t.taxonomy.genresTitle} desc={isCat ? t.taxonomy.categoriesDesc : t.taxonomy.genresDesc} />
      <StaggerList className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => {
          const Icon = isCat ? CATEGORY_ICONS[item.slug as keyof typeof CATEGORY_ICONS] : GENRE_ICONS[item.slug as keyof typeof GENRE_ICONS]
          const count = memes.filter((m) => (isCat ? (m.kategori as string[]) : (m.genre as string[])).includes(item.slug)).length
          return (
            <StaggerItem key={item.slug}>
              <Link
                href={`/${type}/${item.slug}`}
                className="group flex h-full flex-col gap-4 rounded-3xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <span className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${TILE_TONES[i % 3]}`}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-lg font-bold">{tr(item.label, lang)}</span>
                  {'desc' in item && <span className="text-sm leading-relaxed text-muted-foreground">{tr(item.desc, lang)}</span>}
                  <span className="text-xs font-semibold text-primary">
                    {count} {t.common.memes}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          )
        })}
      </StaggerList>
    </div>
  )
}

export function TaxonomyDetail({ type, slug }: { type: 'kategori' | 'genre'; slug: string }) {
  const { t, lang } = useI18n()
  const isCat = type === 'kategori'
  const item = isCat ? getCategory(slug)! : getGenre(slug)!
  const list = memes.filter((m) => (isCat ? (m.kategori as string[]) : (m.genre as string[])).includes(slug))

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <Link href={`/${type}`} className="group mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
        {isCat ? t.taxonomy.allCategories : t.taxonomy.allGenres}
      </Link>
      <SectionHeading as="h1" title={tr(item.label, lang)} desc={'desc' in item ? tr(item.desc, lang) : `${list.length} ${t.common.memes}`} />
      {list.length === 0 ? (
        <p className="max-w-xl rounded-3xl border border-dashed bg-card p-8 leading-relaxed text-muted-foreground">{t.taxonomy.empty}</p>
      ) : (
        <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => (
            <StaggerItem key={m.id}>
              <MemeCard meme={m} />
            </StaggerItem>
          ))}
        </StaggerList>
      )}
    </div>
  )
}
