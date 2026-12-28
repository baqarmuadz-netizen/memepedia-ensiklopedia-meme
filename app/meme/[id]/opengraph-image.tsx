import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getMeme, isPlaceholder, memes } from '@/lib/memes'

export const alt = 'Memepedia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return memes.map((m) => ({ id: m.id }))
}

const MIME: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

async function loadImage(src: string) {
  if (isPlaceholder(src)) return null
  try {
    const data = await readFile(join(process.cwd(), 'public', src))
    const ext = src.split('.').pop()?.toLowerCase() ?? 'jpg'
    return `data:${MIME[ext] ?? 'image/jpeg'};base64,${data.toString('base64')}`
  } catch {
    return null
  }
}

export default async function OgImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const meme = getMeme(id)
  const image = meme ? await loadImage(meme.gambar_url) : null

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#f8f9fd', padding: 48, gap: 48, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', width: 64, height: 64, borderRadius: 16, background: '#3b5bdb', color: 'white', fontSize: 40, fontWeight: 800, alignItems: 'center', justifyContent: 'center', boxShadow: '5px 5px 0 #f5d14a' }}>
              M
            </div>
            <div style={{ display: 'flex', fontSize: 36, fontWeight: 800, color: '#1d2340' }}>
              Meme<span style={{ color: '#3b5bdb' }}>pedia</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, background: '#f5d14a', color: '#3a2a08', padding: '6px 20px', borderRadius: 999, alignSelf: 'flex-start' }}>
              {meme?.tahun ?? ''}
            </div>
            <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, lineHeight: 1.02, color: '#1d2340', letterSpacing: -2 }}>{meme?.nama ?? 'Memepedia'}</div>
            <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.4, color: '#525a7a' }}>
              {(meme?.makna_ortu.id ?? '').slice(0, 120)}
              {(meme?.makna_ortu.id.length ?? 0) > 120 ? '…' : ''}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', width: 440, height: 534, borderRadius: 32, overflow: 'hidden', border: '6px solid #1d2340', background: '#e9ecf5', alignItems: 'center', justifyContent: 'center' }}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" width={440} height={534} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ display: 'flex', fontSize: 120, fontWeight: 800, color: '#3b5bdb' }}>M</div>
          )}
        </div>
      </div>
    ),
    size,
  )
}
