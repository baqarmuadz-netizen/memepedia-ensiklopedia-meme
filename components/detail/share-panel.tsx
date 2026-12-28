'use client'

import { motion } from 'framer-motion'
import { Check, Link2, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Meme } from '@/lib/types'
import { useI18n } from '../providers'

export function SharePanel({ meme }: { meme: Meme }) {
  const { t } = useI18n()
  const [url, setUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [canNativeShare, setCanNativeShare] = useState(false)

  useEffect(() => {
    setUrl(window.location.href.split('#')[0])
    setCanNativeShare(typeof navigator.share === 'function')
  }, [])

  const text = `${meme.nama} (${meme.tahun}) — Memepedia`
  const enc = encodeURIComponent
  const targets = [
    { name: 'WhatsApp', href: `https://wa.me/?text=${enc(`${text} ${url}`)}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
  ]

  async function copy() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex flex-col gap-2.5">
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
        <Share2 className="size-4 text-primary" aria-hidden />
        {t.detail.share}
      </span>
      <div className="flex flex-wrap gap-2">
        {targets.map((s) => (
          <motion.a
            key={s.name}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            {s.name}
          </motion.a>
        ))}
        <motion.button whileTap={{ scale: 0.94 }} type="button" onClick={copy} className="flex items-center gap-1.5 rounded-full border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
          {copied ? <Check className="size-4 text-primary" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
          <span aria-live="polite">{copied ? t.detail.copied : t.detail.copy}</span>
        </motion.button>
        {canNativeShare && (
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => navigator.share({ title: text, url }).catch(() => {})}
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"
          >
            {t.detail.nativeShare}
          </motion.button>
        )}
      </div>
    </div>
  )
}
