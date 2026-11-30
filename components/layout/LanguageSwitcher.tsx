'use client'

import { usePathname } from 'next/navigation'
import {
  localeConfig,
  localesFor,
  routeFor,
  routeKeyForPath,
} from '@/lib/i18n'
import type { Locale } from '@/lib/i18n/types'

export function LanguageSwitcher({
  locale,
  label,
  tone = 'light',
}: {
  locale: Locale
  label: string
  tone?: 'light' | 'dark'
}) {
  const pathname = usePathname() || '/'
  const routeKey = routeKeyForPath(pathname)
  const available = localesFor(routeKey)
  const dark = tone === 'dark'

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center rounded-full border p-0.5 ${
        dark ? 'border-bone/15' : 'border-line'
      }`}
    >
      {available.map((item) => {
        const active = item === locale
        return (
          <a
            key={item}
            href={routeFor(routeKey, item)}
            hrefLang={localeConfig[item].htmlLang}
            lang={localeConfig[item].htmlLang}
            aria-current={active ? 'page' : undefined}
            data-track="language_switch"
            data-track-value={item}
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] transition-colors ${
              active
                ? 'bg-accent text-white'
                : dark
                  ? 'text-bone/55 hover:text-bone'
                  : 'text-slate hover:text-ink'
            }`}
          >
            {localeConfig[item].short}
          </a>
        )
      })}
    </div>
  )
}
