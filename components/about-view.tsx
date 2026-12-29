'use client'

import { BookOpen, Copyright, HeartHandshake, ShieldOff, Sparkles } from 'lucide-react'
import { Reveal, StaggerItem, StaggerList } from './motion'
import { useI18n } from './providers'
import { TILE_TONES } from './taxonomy-icons'

const ICONS = [BookOpen, Copyright, HeartHandshake, ShieldOff]

export function AboutView() {
  const { t } = useI18n()
  const a = t.about

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-16 px-4 py-12 md:px-6 md:py-16">
      <Reveal>
        <h1 className="mb-6 font-heading text-5xl font-extrabold tracking-tight text-balance md:text-6xl">{a.title}</h1>
        <p className="font-heading text-xl leading-relaxed text-pretty md:text-2xl">{a.intro}</p>
      </Reveal>

      <section>
        <Reveal>
          <h2 className="mb-6 font-heading text-3xl font-extrabold">{a.principlesTitle}</h2>
        </Reveal>
        <StaggerList className="grid gap-4 sm:grid-cols-2">
          {a.principles.map((p, i) => {
            const Icon = ICONS[i]
            return (
              <StaggerItem key={p.title} className="flex flex-col gap-3 rounded-3xl border bg-card p-6">
                <span className={`flex size-11 items-center justify-center rounded-2xl ${TILE_TONES[i % 3]}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading text-xl font-bold">{p.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{p.desc}</p>
              </StaggerItem>
            )
          })}
        </StaggerList>
      </section>

      <Reveal>
        <section className="rounded-[1.75rem] bg-primary p-8 text-primary-foreground">
          <h2 className="mb-5 flex items-center gap-2 font-heading text-2xl font-extrabold">
            <Sparkles className="size-6 animate-pulse" aria-hidden />
            {a.roadmapTitle}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {a.roadmap.map((r) => (
              <li key={r} className="rounded-full border border-primary-foreground/30 px-4 py-2 text-sm font-semibold">
                {r}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>


       <section className="border-t pt-8">
          <h2 className="mb-3 font-heading text-2xl font-extrabold">{a.creditsTitle}</h2>
          <p className="leading-relaxed text-muted-foreground">{a.creditsDesc}</p>
        </section>
      
        
     <section className="mt-16 pt-8 border-t">
        <h2 className="text-2xl font-heading mb-6">Developer</h2>
        <div className="flex items-start gap-4">
          <div className="size-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shrink-0">
            M
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-lg">Muadz</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                Founder & Developer
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Kreator digital yang suka meme dan ingin bikin arsip meme edukatif.
            </p>
            <div className="flex gap-4 mt-3">
              <a
                href="https://instagram.com/muadz.archive_"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com/@zennclaude"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>  
  )
}

  

