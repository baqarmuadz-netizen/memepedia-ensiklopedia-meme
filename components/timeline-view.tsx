'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { getByYear } from '@/lib/memes'
import { tr } from '@/lib/types'
import { MemeImage } from './meme-image'
import { useI18n } from './providers'
import { SectionHeading } from './section-heading'

export function TimelineView() {
  const { t, lang } = useI18n()
  const groups = getByYear()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
      <SectionHeading as="h1" title={t.timeline.title} desc={t.timeline.desc} />

      <nav aria-label="Tahun" className="sticky top-16 z-20 -mx-4 mb-10 overflow-x-auto bg-background/85 px-4 py-3 backdrop-blur md:top-20">
        <ul className="flex gap-2">
          {groups.map(([year]) => (
            <li key={year}>
              <a href={`#tahun-${year}`} className="block rounded-full border bg-card px-3.5 py-1.5 font-heading text-sm font-bold transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                {year}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="relative flex flex-col gap-14 border-l-2 border-dashed border-border pl-6 md:pl-10">
        {groups.map(([year, list]) => (
          <li key={year} id={`tahun-${year}`} className="relative scroll-mt-36">
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="absolute -left-[33px] top-2 size-4 rounded-full border-4 border-background bg-primary ring-2 ring-primary md:-left-[49px]"
            />
            <motion.h2
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-5 font-heading text-5xl font-extrabold tracking-tight text-primary md:text-6xl"
            >
              {year}
            </motion.h2>
            <ul className="flex flex-col gap-4">
              {list.map((m, i) => (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link href={`/meme/${m.id}`} className="group flex items-center gap-4 rounded-3xl border bg-card p-3 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg md:gap-6 md:p-4">
                    <MemeImage src={m.gambar_url} alt="" className="size-20 shrink-0 rounded-2xl md:size-28" sizes="112px" />
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="font-heading text-xl font-bold group-hover:text-primary">{m.nama}</h3>
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{tr(m.makna_ortu, lang)}</p>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
