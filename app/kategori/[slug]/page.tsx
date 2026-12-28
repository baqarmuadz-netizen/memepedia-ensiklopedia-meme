import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TaxonomyDetail } from '@/components/taxonomy-views'
import { CATEGORIES, getCategory } from '@/lib/taxonomy'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = getCategory(slug)
  return c ? { title: `Kategori ${c.label.id}`, description: c.desc.id } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getCategory(slug)) notFound()
  return <TaxonomyDetail type="kategori" slug={slug} />
}
