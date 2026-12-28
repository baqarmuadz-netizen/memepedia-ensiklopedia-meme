import {
  Clapperboard,
  Drama,
  Earth,
  Flame,
  Frown,
  Heart,
  LayoutTemplate,
  Landmark,
  Languages,
  MapPin,
  Mic2,
  PawPrint,
  Repeat,
  Shapes,
  Smile,
  Swords,
  Trophy,
  UtensilsCrossed,
  Video,
  Volume2,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { CategorySlug, GenreSlug } from '@/lib/types'

export const CATEGORY_ICONS: Record<CategorySlug, LucideIcon> = {
  politik: Landmark,
  hiburan: Clapperboard,
  olahraga: Trophy,
  kuliner: UtensilsCrossed,
  bahasa: Languages,
  hewan: PawPrint,
  'tokoh-publik': Mic2,
  'meme-daerah': MapPin,
  global: Earth,
}

export const GENRE_ICONS: Record<GenreSlug, LucideIcon> = {
  absurd: Shapes,
  relatable: Smile,
  satir: Drama,
  'dark-humor': Flame,
  wholesome: Heart,
  cringe: Frown,
  reaction: Zap,
  template: LayoutTemplate,
  video: Video,
  audio: Volume2,
  regional: Swords,
  global: Repeat,
}

// Cycles through the brand palette so tiles stay colorful but within 3 accents.
export const TILE_TONES = [
  'bg-primary/10 text-primary',
  'bg-highlight/30 text-highlight-foreground dark:text-highlight',
  'bg-pop/10 text-pop',
] as const
