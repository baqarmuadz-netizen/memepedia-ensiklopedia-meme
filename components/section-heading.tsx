import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Reveal } from './motion'

export function SectionHeading({
  title,
  desc,
  href,
  linkLabel,
  as: Tag = 'h2',
}: {
  title: string
  desc?: string
  href?: string
  linkLabel?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <Reveal className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-2xl flex-col gap-2">
        <Tag className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">{title}</Tag>
        {desc && <p className="leading-relaxed text-muted-foreground text-pretty">{desc}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          {linkLabel}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </Reveal>
  )
}
