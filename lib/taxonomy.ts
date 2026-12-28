import type { CategorySlug, GenreSlug, Localized } from './types'

export interface Category {
  slug: CategorySlug
  label: Localized
  desc: Localized
}

export interface Genre {
  slug: GenreSlug
  label: Localized
}

export const CATEGORIES: Category[] = [
  {
    slug: 'politik',
    label: { id: 'Politik', en: 'Politics', pt: 'Política', es: 'Política' },
    desc: { id: 'Satire kekuasaan & kebijakan', en: 'Satire of power & policy', pt: 'Sátira do poder', es: 'Sátira del poder' },
  },
  {
    slug: 'hiburan',
    label: { id: 'Hiburan', en: 'Entertainment', pt: 'Entretenimento', es: 'Entretenimiento' },
    desc: { id: 'Film, musik, serial, TV', en: 'Film, music, shows, TV', pt: 'Filmes, música, séries', es: 'Cine, música, series' },
  },
  {
    slug: 'olahraga',
    label: { id: 'Olahraga', en: 'Sports', pt: 'Esportes', es: 'Deportes' },
    desc: { id: 'Momen lapangan yang abadi', en: 'Unforgettable game moments', pt: 'Momentos de jogo', es: 'Momentos de juego' },
  },
  {
    slug: 'kuliner',
    label: { id: 'Kuliner', en: 'Food', pt: 'Culinária', es: 'Comida' },
    desc: { id: 'Makanan, minuman, & drama dapur', en: 'Food, drinks & kitchen drama', pt: 'Comida e bebida', es: 'Comida y bebida' },
  },
  {
    slug: 'bahasa',
    label: { id: 'Bahasa', en: 'Language', pt: 'Linguagem', es: 'Lenguaje' },
    desc: { id: 'Plesetan, frasa, & gaya ketik', en: 'Wordplay, phrases & typing styles', pt: 'Trocadilhos e frases', es: 'Juegos de palabras' },
  },
  {
    slug: 'hewan',
    label: { id: 'Hewan', en: 'Animals', pt: 'Animais', es: 'Animales' },
    desc: { id: 'Kucing, anjing, & kawan-kawan', en: 'Cats, dogs & friends', pt: 'Gatos, cães e amigos', es: 'Gatos, perros y amigos' },
  },
  {
    slug: 'tokoh-publik',
    label: { id: 'Tokoh Publik', en: 'Public Figures', pt: 'Figuras Públicas', es: 'Figuras Públicas' },
    desc: { id: 'Selebritas & figur terkenal', en: 'Celebrities & famous faces', pt: 'Celebridades', es: 'Celebridades' },
  },
  {
    slug: 'meme-daerah',
    label: { id: 'Meme Daerah', en: 'Regional Memes', pt: 'Memes Regionais', es: 'Memes Regionales' },
    desc: { id: 'Humor khas dari berbagai daerah', en: 'Humor rooted in local places', pt: 'Humor local', es: 'Humor local' },
  },
  {
    slug: 'global',
    label: { id: 'Global', en: 'Global', pt: 'Global', es: 'Global' },
    desc: { id: 'Dikenal di seluruh internet', en: 'Known across the internet', pt: 'Conhecidos no mundo todo', es: 'Conocidos en todo el mundo' },
  },
]

export const GENRES: Genre[] = [
  { slug: 'absurd', label: { id: 'Absurd', en: 'Absurd', pt: 'Absurdo', es: 'Absurdo' } },
  { slug: 'relatable', label: { id: 'Relatable', en: 'Relatable', pt: 'Identificável', es: 'Identificable' } },
  { slug: 'satir', label: { id: 'Satir', en: 'Satire', pt: 'Sátira', es: 'Sátira' } },
  { slug: 'dark-humor', label: { id: 'Dark Humor', en: 'Dark Humor', pt: 'Humor Ácido', es: 'Humor Negro' } },
  { slug: 'wholesome', label: { id: 'Wholesome', en: 'Wholesome', pt: 'Fofo', es: 'Tierno' } },
  { slug: 'cringe', label: { id: 'Cringe', en: 'Cringe', pt: 'Cringe', es: 'Cringe' } },
  { slug: 'reaction', label: { id: 'Reaction', en: 'Reaction', pt: 'Reação', es: 'Reacción' } },
  { slug: 'template', label: { id: 'Template', en: 'Template', pt: 'Template', es: 'Plantilla' } },
  { slug: 'video', label: { id: 'Video/GIF', en: 'Video/GIF', pt: 'Vídeo/GIF', es: 'Video/GIF' } },
  { slug: 'audio', label: { id: 'Audio/Sound', en: 'Audio/Sound', pt: 'Áudio/Som', es: 'Audio/Sonido' } },
  { slug: 'regional', label: { id: 'Regional', en: 'Regional', pt: 'Regional', es: 'Regional' } },
  { slug: 'global', label: { id: 'Global', en: 'Global', pt: 'Global', es: 'Global' } },
]

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)
}

export function getGenre(slug: string) {
  return GENRES.find((g) => g.slug === slug)
}
