import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TaxonomyDetail } from '@/components/taxonomy-views'
import { GENRES, getGenre } from '@/lib/taxonomy'

export function generateStaticParams() {
  return GENRES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const g = getGenre(slug)
  return g ? { title: `Genre ${g.label.id}` } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getGenre(slug)) notFound()
  return <TaxonomyDetail type="genre" slug={slug} />
}
