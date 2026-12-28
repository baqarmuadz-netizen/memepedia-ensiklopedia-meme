'use client'

import { HeartHandshake } from 'lucide-react'
import Link from 'next/link'
import { Logo } from './logo'
import { useI18n } from './providers'

export function SiteFooter() {
  const { t } = useI18n()
  const links = [
    { href: '/kategori', label: t.nav.categories },
    { href: '/genre', label: t.nav.genres },
    { href: '/timeline', label: t.nav.timeline },
    { href: '/kontribusi', label: t.nav.contribute },
    { href: '/tentang', label: t.nav.about },
  ]

  return (
    <footer className="mt-24 border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex max-w-sm flex-col gap-3">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
          <p className="flex items-center gap-2">
            <HeartHandshake className="size-4 text-pop" aria-hidden />
            {t.footer.nonProfit}
          </p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
