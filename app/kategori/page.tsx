import type { Metadata } from 'next'
import { TaxonomyIndex } from '@/components/taxonomy-views'

export const metadata: Metadata = { title: 'Kategori', description: 'Jelajahi meme berdasarkan kategori: politik, hiburan, olahraga, kuliner, dan lainnya.' }

export default function KategoriPage() {
  return <TaxonomyIndex type="kategori" />
}
