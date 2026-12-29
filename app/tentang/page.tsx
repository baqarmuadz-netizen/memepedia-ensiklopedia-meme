import type { Metadata } from 'next'
import { AboutView } from '@/components/about-view'

export const metadata: Metadata = { title: 'Tentang', description: 'MemeDex: ensiklopedia meme multibahasa, edukatif, dan non-monetisasi.' }

export default function TentangPage() {
  return <AboutView />
}
 
