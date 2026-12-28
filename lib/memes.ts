import { memes } from '@/data/memes'
import { CATEGORIES, GENRES } from './taxonomy'
import type { Lang, Meme } from './types'
import { tr } from './types'

export function getMeme(id: string) {
  return memes.find((m) => m.id === id)
}

export function getRelated(meme: Meme): Meme[] {
  const explicit = meme.terkait.map(getMeme).filter((m): m is Meme => Boolean(m))
  if (explicit.length >= 3) return explicit.slice(0, 3)
  const extras = memes
    .filter((m) => m.id !== meme.id && !meme.terkait.includes(m.id))
    .map((m) => ({ m, score: m.genre.filter((g) => meme.genre.includes(g)).length + m.tag.filter((t) => meme.tag.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.m)
  return [...explicit, ...extras].slice(0, 3)
}

export function getTrending(limit = 6) {
  return [...memes].sort((a, b) => (b.trending ?? 0) - (a.trending ?? 0)).slice(0, limit)
}

export function getByYear() {
  const map = new Map<number, Meme[]>()
  for (const m of memes) map.set(m.tahun, [...(map.get(m.tahun) ?? []), m])
  return [...map.entries()].sort((a, b) => a[0] - b[0])
}

export function searchMemes(query: string, lang: Lang) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return memes.filter((m) => {
    const haystack = [
      m.nama,
      String(m.tahun),
      ...m.tag,
      ...m.genre.map((g) => tr(GENRES.find((x) => x.slug === g)!.label, lang)),
      ...m.kategori.map((c) => tr(CATEGORIES.find((x) => x.slug === c)!.label, lang)),
      tr(m.asal_usul, lang),
      tr(m.makna_ortu, lang),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

export function isPlaceholder(src: string) {
  return src.includes('placeholder')
}

export { memes }
