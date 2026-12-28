'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Image from 'next/image'
import { Typewriter } from '../motion'
import { useI18n } from '../providers'
import { MemeSearch } from './meme-search'

const FLOATERS = [
  { src: '/images/doge.jpg', alt: '', className: 'left-[4%] top-24 hidden w-36 xl:block', tilt: '-8deg', delay: '0s' },
  { src: '/images/this-is-fine.jpg', alt: '', className: 'right-[3%] top-16 hidden w-44 xl:block', tilt: '6deg', delay: '-2s' },
  { src: '/images/tung-tung-tung-sahur.png', alt: '', className: 'right-[9%] bottom-6 hidden w-32 xl:block', tilt: '-4deg', delay: '-4s' },
]

export function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -left-24 -top-24 size-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="animate-drift absolute -right-20 top-10 size-72 rounded-full bg-highlight/40 blur-3xl [animation-delay:-6s]" />
        <div className="animate-drift absolute bottom-0 left-1/3 size-64 rounded-full bg-pop/15 blur-3xl [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {FLOATERS.map((f) => (
        <div
          key={f.src}
          aria-hidden
          className={`animate-float absolute -z-10 overflow-hidden rounded-2xl border-4 border-card bg-card shadow-xl ${f.className}`}
          style={{ ['--tilt' as string]: f.tilt, animationDelay: f.delay }}
        >
          <Image src={f.src} alt={f.alt} width={240} height={200} className="aspect-[6/5] w-full object-cover" />
        </div>
      ))}

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pb-16 pt-14 text-center md:pb-24 md:pt-24">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-semibold shadow-sm"
        >
          <Sparkles className="size-4 animate-pulse text-pop" aria-hidden />
          {t.hero.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-5xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-7xl"
        >
          {t.hero.title.split(' ').map((word, i, arr) =>
            i === arr.length - 1 ? (
              <span key={i} className="relative inline-block">
                <span className="relative z-10">{word}</span>
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
                  className="absolute inset-x-[-4px] bottom-[0.08em] -z-0 h-[0.35em] origin-left -rotate-1 rounded-md bg-highlight"
                />
              </span>
            ) : (
              <span key={i}>{word} </span>
            ),
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="min-h-[1.75em] text-lg font-medium text-muted-foreground md:text-xl"
        >
          {t.hero.prefix} <Typewriter key={t.hero.prefix} words={t.hero.words} className="font-bold text-primary" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="w-full"
        >
          <MemeSearch />
        </motion.div>
      </div>
    </section>
  )
}
