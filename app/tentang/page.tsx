import type { Metadata } from 'next'
import { AboutView } from '@/components/about-view'

export const metadata: Metadata = { title: 'Tentang', description: 'MemeDex: ensiklopedia meme multibahasa, edukatif, dan non-monetisasi.' }

export default function TentangPage() {
  return <AboutView />
}
<section className="mt-16 pt-8 border-t">
  <h2 className="text-2xl font-heading mb-6">Developer</h2>
  <div className="flex items-start gap-4">
    <div className="size-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shrink-0">
      M
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-2 flex-wrap">
        <p className="font-semibold text-lg">Muadz</p>
        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
          Founder & Developer
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Kreator digital yang suka meme dan ingin bikin arsip meme edukatif.
      </p>
      <div className="flex gap-4 mt-3">
        <a
          href="https://instagram.com/muadz.archive_"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          Instagram
        </a>
        <a
          href="https://tiktok.com/@zennclaude"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          TikTok
        </a>
      </div>
    </div>
  </div>
</section>
