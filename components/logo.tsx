import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Memepedia — beranda">
      <span className="flex size-9 -rotate-6 items-center justify-center rounded-xl bg-primary font-heading text-xl font-extrabold text-primary-foreground shadow-[3px_3px_0_0_var(--highlight)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
        M
      </span>
      <span className="font-heading text-xl font-extrabold tracking-tight">
        Meme<span className="text-primary">pedia</span>
      </span>
    </Link>
  )
}
