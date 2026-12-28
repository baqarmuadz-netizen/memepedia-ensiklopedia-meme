'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Download, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { isPlaceholder } from '@/lib/memes'
import type { Meme } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useI18n } from '../providers'

type Option =
  | { key: string; label: string; hint: string; kind: 'original' }
  | { key: string; label: string; hint: string; kind: 'resize'; height: number; mime: string; ext: string }
  | { key: string; label: string; hint: string; kind: 'square'; size: number; mime: string; ext: string }
  | { key: string; label: string; hint: string; kind: 'convert'; mime: string; ext: string }
  | { key: string; label: string; hint: string; kind: 'motion'; ext: string }

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function save(href: string, filename: string) {
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function DownloadPanel({ meme }: { meme: Meme }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const disabled = isPlaceholder(meme.gambar_url)
  const hasMotion = meme.genre.includes('video')
  const originalExt = meme.gambar_url.split('.').pop() ?? 'jpg'

  const options: Option[] = [
    { key: 'original', label: t.detail.original, hint: originalExt.toUpperCase(), kind: 'original' },
    { key: 'hd', label: 'HD', hint: '1080p · JPG', kind: 'resize', height: 1080, mime: 'image/jpeg', ext: 'jpg' },
    { key: 'sd', label: 'SD', hint: '720p · JPG', kind: 'resize', height: 720, mime: 'image/jpeg', ext: 'jpg' },
    { key: 'thumb', label: 'Thumbnail', hint: '300×300', kind: 'square', size: 300, mime: 'image/jpeg', ext: 'jpg' },
    { key: 'webp', label: 'WebP', hint: t.detail.original, kind: 'convert', mime: 'image/webp', ext: 'webp' },
    { key: 'png', label: 'PNG', hint: t.detail.original, kind: 'convert', mime: 'image/png', ext: 'png' },
    { key: 'jpg', label: 'JPG', hint: t.detail.original, kind: 'convert', mime: 'image/jpeg', ext: 'jpg' },
    { key: 'gif', label: 'GIF', hint: t.detail.onlyMotion, kind: 'motion', ext: 'gif' },
    { key: 'mp4', label: 'MP4', hint: t.detail.onlyMotion, kind: 'motion', ext: 'mp4' },
  ]

  async function run(o: Option) {
    const base = `memepedia-${meme.id}`
    if (o.kind === 'original') return save(meme.gambar_url, `${base}.${originalExt}`)
    if (o.kind === 'motion') return
    setBusy(o.key)
    try {
      const img = await loadImage(meme.gambar_url)
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!
      if (o.kind === 'square') {
        const side = Math.min(img.naturalWidth, img.naturalHeight)
        canvas.width = canvas.height = o.size
        ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, o.size, o.size)
      } else {
        const scale = o.kind === 'resize' ? o.height / img.naturalHeight : 1
        canvas.width = Math.round(img.naturalWidth * scale)
        canvas.height = Math.round(img.naturalHeight * scale)
        if (o.mime === 'image/jpeg') {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        }
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      }
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, o.mime, 0.92))
      if (!blob) return
      const href = URL.createObjectURL(blob)
      save(href, `${base}-${o.key}.${o.ext}`)
      setTimeout(() => URL.revokeObjectURL(href), 2000)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="rounded-3xl border bg-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="download-options"
        disabled={disabled}
        className="flex w-full items-center justify-between gap-3 rounded-3xl px-5 py-4 text-left font-bold transition-colors hover:bg-muted/60 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="flex items-center gap-2.5">
          <motion.span animate={open ? { y: [0, 3, 0] } : {}} transition={{ repeat: open ? Infinity : 0, duration: 1.2 }} className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Download className="size-4" aria-hidden />
          </motion.span>
          {t.detail.download}
        </span>
        <ChevronDown className={cn('size-5 transition-transform duration-300', open && 'rotate-180')} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id="download-options" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="flex flex-col gap-3 px-5 pb-5">
              <p className="text-sm text-muted-foreground">{t.detail.downloadDesc}</p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {options.map((o) => {
                  const unavailable = o.kind === 'motion' && !hasMotion
                  return (
                    <li key={o.key}>
                      <motion.button
                        type="button"
                        whileTap={unavailable ? undefined : { scale: 0.95 }}
                        disabled={unavailable || busy !== null}
                        onClick={() => run(o)}
                        className="flex w-full flex-col items-start gap-0.5 rounded-2xl border px-3 py-2.5 text-left transition-colors hover:border-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border disabled:hover:bg-transparent"
                      >
                        <span className="flex items-center gap-1.5 text-sm font-bold">
                          {busy === o.key && <Loader2 className="size-3.5 animate-spin" aria-hidden />}
                          {o.label}
                        </span>
                        <span className="text-xs text-muted-foreground">{busy === o.key ? t.detail.processing : o.hint}</span>
                      </motion.button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
