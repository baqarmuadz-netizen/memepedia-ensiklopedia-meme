import type { Metadata } from 'next'
import { TimelineView } from '@/components/timeline-view'

export const metadata: Metadata = { title: 'Timeline', description: 'Perjalanan meme dari tahun ke tahun berdasarkan tahun viralnya.' }

export default function TimelinePage() {
  return <TimelineView />
}
