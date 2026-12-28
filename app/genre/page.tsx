import type { Metadata } from 'next'
import { TaxonomyIndex } from '@/components/taxonomy-views'

export const metadata: Metadata = { title: 'Genre', description: 'Jelajahi meme berdasarkan gaya humor: absurd, relatable, satir, wholesome, dan lainnya.' }

export default function GenrePage() {
  return <TaxonomyIndex type="genre" />
}
