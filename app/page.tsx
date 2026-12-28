import { Hero } from '@/components/home/hero'
import { CategoriesSection, GenresSection, TimelineCta, TrendingSection } from '@/components/home/home-sections'
import { MemeOfTheDay } from '@/components/home/meme-of-the-day'
import { Stats } from '@/components/home/stats'

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <Hero />
      <div className="-mt-10 flex flex-col gap-20 md:-mt-16 md:gap-28">
        <Stats />
        <MemeOfTheDay />
        <TrendingSection />
        <CategoriesSection />
        <GenresSection />
        <TimelineCta />
      </div>
    </div>
  )
}
