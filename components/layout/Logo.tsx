import Image from 'next/image'
import Link from 'next/link'
import { routes } from '@/lib/i18n/routes'
import type { Locale } from '@/lib/i18n/types'

export function Logo({
  locale,
  tone = 'light',
  priority = false,
}: {
  locale: Locale
  tone?: 'light' | 'dark'
  priority?: boolean
}) {
  const dark = tone === 'dark'
  return (
    <Link
      href={routes.home[locale]}
      className="group inline-flex items-center gap-3 rounded-sm"
    >
      <Image
        src="/brand/mimir-mark-160.webp"
        alt=""
        aria-hidden="true"
        width={160}
        height={79}
        priority={priority}
        className="h-9 w-auto transition-transform duration-200 group-hover:scale-[1.03] sm:h-10"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.45rem] tracking-tight sm:text-[1.6rem] ${
            dark ? 'text-ink' : 'text-bone'
          }`}
        >
          Mímir
        </span>
        <span
          className={`mt-1 font-mono text-[8px] uppercase tracking-[0.26em] sm:text-[9px] ${
            dark ? 'text-slate' : 'text-bone/65'
          }`}
        >
          Software Factory
        </span>
      </span>
    </Link>
  )
}
