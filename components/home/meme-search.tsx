'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import { useDeferredValue, useId, useMemo, useState } from 'react'
import { searchMemes } from '@/lib/memes'
import { tr } from '@/lib/types'
import { MemeImage } from '../meme-image'
import { useI18n } from '../providers'

const SUGGESTIONS = ['doge', 'spongebob', '2017', 'reaction', 'sahur']

export function MemeSearch() {
  const { t, lang } = useI18n()
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const results = useMemo(() => searchMemes(deferred, lang), [deferred, lang])
  const inputId = useId()
  const resultsId = useId()
  const hasQuery = deferred.trim().length > 0

  return (
    <div className="flex w-full flex-col gap-3 text-left">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="group relative">
        <label htmlFor={inputId} className="sr-only">
          {t.hero.label}
        </label>
        <Search
          className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
          aria-hidden
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.hero.placeholder}
          autoComplete="off"
          aria-controls={resultsId}
          className="h-16 w-full rounded-full border-2 bg-card pl-14 pr-14 text-base font-medium shadow-[0_6px_0_0_var(--border)] outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:shadow-[0_6px_0_0_var(--primary)] [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={t.hero.clear}
            className="absolute right-4 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-muted transition-transform hover:rotate-90"
          >
            <X className="size-4" aria-hidden />
          </button>
        )}
      </form>

      {!hasQuery && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-muted-foreground">{t.hero.suggestions}</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="rounded-full border bg-card px-3 py-1 font-medium transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary active:translate-y-0"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div id={resultsId} aria-live="polite">
        <AnimatePresence mode="popLayout">
          {hasQuery && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-3xl border bg-card p-2 shadow-xl"
            >
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {results.length} {t.hero.results} &ldquo;{deferred}&rdquo;
              </p>
              {results.length === 0 ? (
                <p className="px-3 py-4 text-sm leading-relaxed text-muted-foreground">{t.hero.none}</p>
              ) : (
                <ul className="flex flex-col">
                  {results.map((m, i) => (
                    <motion.li key={m.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                      <Link href={`/meme/${m.id}`} className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-muted">
                        <MemeImage src={m.gambar_url} alt="" className="size-14 shrink-0 rounded-xl" sizes="56px" />
                        <div className="flex min-w-0 flex-col">
                          <span className="font-heading font-bold">
                            {m.nama} <span className="font-sans text-sm font-medium text-muted-foreground">· {m.tahun}</span>
                          </span>
                          <span className="truncate text-sm text-muted-foreground">{tr(m.makna_ortu, lang)}</span>
                        </div>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
