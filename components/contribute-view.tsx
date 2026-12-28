'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Loader2, Send } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './motion'
import { useI18n } from './providers'
import { SectionHeading } from './section-heading'

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID
const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL

type State = 'idle' | 'sending' | 'done' | 'error'

const inputClass =
  'w-full rounded-2xl border-2 bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-primary'

export function ContributeView() {
  const { t } = useI18n()
  const c = t.contribute
  const [state, setState] = useState<State>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!FORMSPREE_ID) return
    setState('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(FORMSPREE_ID)}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      })
      if (!res.ok) throw new Error('failed')
      e.currentTarget?.reset()
      setState('done')
    } catch {
      setState('error')
    }
  }

  const fields = [
    { name: 'nama', label: c.name, ph: c.namePh, required: true, maxLength: 120 },
    { name: 'tahun', label: c.year, ph: '2025', required: false, type: 'number' },
    { name: 'sumber', label: c.link, ph: c.linkPh, required: true, type: 'url', maxLength: 500 },
    { name: 'email', label: c.email, ph: c.emailPh, required: false, type: 'email', maxLength: 200 },
  ]

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1fr_22rem]">
      <div>
        <SectionHeading as="h1" title={c.title} desc={c.desc} />
        <Reveal>
          <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[1.75rem] border bg-card p-5 shadow-sm md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.name} className="flex flex-col gap-2 text-sm font-semibold">
                  {f.label}
                  <input name={f.name} type={f.type ?? 'text'} required={f.required} maxLength={f.maxLength} min={f.type === 'number' ? 1990 : undefined} max={f.type === 'number' ? 2100 : undefined} placeholder={f.ph} className={inputClass} />
                </label>
              ))}
            </div>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              {c.origin}
              <textarea name="asal_usul" required rows={3} maxLength={2000} placeholder={c.originPh} className={inputClass} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              {c.meaning}
              <textarea name="makna" required rows={3} maxLength={2000} placeholder={c.meaningPh} className={inputClass} />
            </label>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            {!FORMSPREE_ID && <p className="rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">{c.notConfigured}</p>}

            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={!FORMSPREE_ID || state === 'sending'}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-[0_4px_0_0_color-mix(in_oklch,var(--primary),black_30%)] transition-all hover:-translate-y-0.5 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                {state === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
                {state === 'sending' ? c.submitting : c.submit}
              </motion.button>
              {GOOGLE_FORM_URL && (
                <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                  {c.googleForm}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              )}
            </div>

            <div aria-live="polite">
              <AnimatePresence>
                {state === 'done' && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-2xl bg-primary/10 px-4 py-3 font-semibold text-primary">
                    <CheckCircle2 className="size-5" aria-hidden />
                    {c.success}
                  </motion.p>
                )}
                {state === 'error' && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-destructive/10 px-4 py-3 font-semibold text-destructive">
                    {c.error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>

      <aside className="flex flex-col gap-6 lg:pt-28">
        <Reveal delay={0.1}>
          <section className="rounded-3xl bg-highlight p-6 text-highlight-foreground">
            <h2 className="mb-3 font-heading text-xl font-extrabold">{c.guideTitle}</h2>
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed">
              {c.guide.map((g) => (
                <li key={g} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal delay={0.2}>
          <section className="rounded-3xl border bg-card p-6">
            <h2 className="mb-4 font-heading text-xl font-extrabold">{c.flowTitle}</h2>
            <ol className="flex flex-col gap-4">
              {c.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </Reveal>
      </aside>
    </div>
  )
}
