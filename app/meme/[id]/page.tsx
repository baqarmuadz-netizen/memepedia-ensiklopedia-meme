import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MemeDetail } from '@/components/detail/meme-detail'
import { getMeme, memes } from '@/lib/memes'

export function generateStaticParams() {
  return memes.map((m) => ({ id: m.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const meme = getMeme(id)
  if (!meme) return {}
  return {
    title: `${meme.nama} (${meme.tahun})`,
    description: meme.makna_ortu.id,
    openGraph: { title: `${meme.nama} — Memepedia`, description: meme.makna_ortu.id, type: 'article' },
    twitter: { card: 'summary_large_image', title: `${meme.nama} — Memepedia`, description: meme.makna_ortu.id },
  }
}

export default async function MemePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const meme = getMeme(id)
  if (!meme) notFound()
  return <MemeDetail id={meme.id} />
}
