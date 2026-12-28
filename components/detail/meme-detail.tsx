'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, Compass, Copyright, FileText, Layers, Lightbulb, Shuffle } from 'lucide-react'
import Link from 'next/link'
import { getMeme, getRelated, isPlaceholder } from '@/lib/memes'
import { getCategory, getGenre } from '@/lib/taxonomy'
import { hasTranslation, tr } from '@/lib/types'
import { MemeCard } from '../meme-card'
import { MemeImage } from '../meme-image'
import { Reveal, StaggerItem, StaggerList } from '../motion'
import { useI18n } from '../providers'
import { StatusBadge } from '../status-badge'
import { DownloadPanel } from './download-panel'
import { MeaningModes } from './meaning-modes'
import { SharePanel } from './share-panel'

function Block({ icon: Icon, title, children, delay = 0 }: { icon: typeof BookOpen; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <section className="flex flex-col gap-3 border-t pt-8">
        <h2 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
          <Icon className="size-4 text-primary" aria-hidden />
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  )
}

export function MemeDetail({ id }: { id: string }) {
  const { t, lang } = useI18n()
  const meme = getMeme(id)!
  const related = getRelated(meme)
  const untranslated = (lang === 'pt' || lang === 'es') && !hasTranslation(meme.asal_usul, lang)

  return (
    <article className="mx-auto max-w-6xl px-4 pb-8 pt-8 md:px-6 md:pt-12">
      <Link href="/" className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
        {t.common.back}
      </Link>

      <header className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col gap-3">
          <MemeImage
            src={meme.gambar_url}
            alt={tr(meme.arsip_teks, lang)}
            className="aspect-[4/3] rounded-[1.75rem] border shadow-2xl shadow-primary/10"
            sizes="(min-width: 1024px) 55vw, 100vw"
            fit="contain"
            priority
          />
          {isPlaceholder(meme.gambar_url) && <p className="text-sm text-muted-foreground">{t.detail.placeholderNote}</p>}
        </motion.div>

        <div className="flex flex-col gap-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-highlight px-3 py-1 font-bold text-highlight-foreground">{meme.tahun}</span>
              <StatusBadge status={meme.status} />
            </div>
            <h1 className="font-heading text-5xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-6xl">{meme.nama}</h1>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{tr(meme.makna_ortu, lang)}</p>
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-3xl border bg-card p-5 text-sm">
            <div className="flex flex-col gap-1.5">
              <dt className="font-semibold text-muted-foreground">{t.detail.year}</dt>
              <dd>
                <Link href={`/timeline#tahun-${meme.tahun}`} className="font-heading text-lg font-bold hover:text-primary">
                  {meme.tahun}
                </Link>
              </dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <dt className="font-semibold text-muted-foreground">{t.detail.status}</dt>
              <dd className="font-heading text-lg font-bold">{t.status[meme.status]}</dd>
            </div>
            <div className="col-span-2 flex flex-col gap-1.5">
              <dt className="font-semibold text-muted-foreground">{t.detail.genres}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {meme.genre.map((g) => (
                  <Link key={g} href={`/genre/${g}`} className="rounded-full border px-3 py-1 font-medium transition-colors hover:border-primary hover:text-primary">
                    {tr(getGenre(g)!.label, lang)}
                  </Link>
                ))}
              </dd>
            </div>
            <div className="col-span-2 flex flex-col gap-1.5">
              <dt className="font-semibold text-muted-foreground">{t.detail.categories}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {meme.kategori.map((c) => (
                  <Link key={c} href={`/kategori/${c}`} className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                    {tr(getCategory(c)!.label, lang)}
                  </Link>
                ))}
              </dd>
            </div>
          </motion.dl>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-col gap-3">
            <SharePanel meme={meme} />
            <DownloadPanel meme={meme} />
          </motion.div>
        </div>
      </header>

      {untranslated && (
        <p role="note" className="mt-10 rounded-2xl border border-dashed bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
          {t.detail.translationNotice}
        </p>
      )}

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-16">
        <div className="flex max-w-2xl flex-col gap-10">
          <Reveal>
            <MeaningModes meme={meme} />
          </Reveal>

          <Block icon={BookOpen} title={t.detail.origin}>
            <p className="font-heading text-xl leading-relaxed text-pretty md:text-2xl">{tr(meme.asal_usul, lang)}</p>
          </Block>

          <Block icon={Compass} title={t.detail.context}>
            <p className="text-lg leading-relaxed text-pretty">{tr(meme.konteks, lang)}</p>
          </Block>

          <Block icon={Lightbulb} title={t.detail.whenToUse}>
            <ul className="flex flex-col gap-3">
              {meme.kapan_dipakai.map((k, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-highlight" aria-hidden />
                  {tr(k, lang)}
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={Shuffle} title={t.detail.variations}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {meme.variasi.map((v, i) => (
                <li key={i} className="rounded-2xl border bg-card p-4 text-sm leading-relaxed">
                  {tr(v, lang)}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          <Block icon={Layers} title={t.detail.tags}>
            <ul className="flex flex-wrap gap-1.5">
              {meme.tag.map((tag) => (
                <li key={tag} className="rounded-lg bg-muted px-2.5 py-1 text-sm font-medium">
                  #{tag}
                </li>
              ))}
            </ul>
          </Block>
          <Block icon={FileText} title={t.detail.archive}>
            <p className="text-xs text-muted-foreground">{t.detail.archiveDesc}</p>
            <p className="rounded-2xl bg-muted p-4 text-sm italic leading-relaxed">{tr(meme.arsip_teks, lang)}</p>
          </Block>
          <Block icon={Copyright} title={t.detail.credit}>
            <p className="text-sm leading-relaxed text-muted-foreground">{meme.kredit}</p>
          </Block>
        </aside>
      </div>

      <section aria-labelledby="related-title" className="mt-20">
        <Reveal>
          <h2 id="related-title" className="mb-6 font-heading text-3xl font-extrabold tracking-tight">
            {t.detail.related}
          </h2>
        </Reveal>
        <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((m) => (
            <StaggerItem key={m.id}>
              <MemeCard meme={m} />
            </StaggerItem>
          ))}
        </StaggerList>
      </section>
    </article>
  )
}
