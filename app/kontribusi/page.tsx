import type { Metadata } from 'next'
import { ContributeView } from '@/components/contribute-view'

export const metadata: Metadata = { title: 'Kontribusi', description: 'Kirim meme beserta konteksnya. Setiap kiriman dimoderasi manual.' }

export default function KontribusiPage() {
  return <ContributeView />
}
