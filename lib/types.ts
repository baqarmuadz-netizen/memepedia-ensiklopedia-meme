export type Lang =
  | 'id' | 'en' | 'pt' | 'es'
  | 'fr' | 'de' | 'ja' | 'ko' | 'zh' | 'ar' | 'hi' | 'tr'
  | 'ru' | 'th' | 'vi' | 'ms' | 'fil'
export type Localized = { id: string; en: string; pt?: string; es?: string }

export type CategorySlug =
  | 'politik'
  | 'hiburan'
  | 'olahraga'
  | 'kuliner'
  | 'bahasa'
  | 'hewan'
  | 'tokoh-publik'
  | 'meme-daerah'
  | 'global'

export type GenreSlug =
  | 'absurd'
  | 'relatable'
  | 'satir'
  | 'dark-humor'
  | 'wholesome'
  | 'cringe'
  | 'reaction'
  | 'template'
  | 'video'
  | 'audio'
  | 'regional'
  | 'global'

export type MemeStatus = 'aktif' | 'klasik' | 'bangkit' | 'redup'

export interface Meme {
  id: string
  nama: string
  tahun: number
  kategori: CategorySlug[]
  genre: GenreSlug[]
  gambar_url: string
  kredit: string
  arsip_teks: Localized
  asal_usul: Localized
  konteks: Localized
  makna_gaul: Localized
  makna_ortu: Localized
  kapan_dipakai: Localized[]
  variasi: Localized[]
  status: MemeStatus
  tag: string[]
  terkait: string[]
  trending?: number
}

export function tr(text: Localized, lang: Lang): string {
  return text[lang] ?? text.en
}

export function hasTranslation(text: Localized, lang: Lang): boolean {
  return Boolean(text[lang])
}
