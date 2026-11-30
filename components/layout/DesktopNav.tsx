'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localesFor, primaryNav, routes, routeKeyForPath } from '@/lib/i18n/routes'
import type { Locale, SiteContent } from '@/lib/i18n/types'

export function DesktopNav({
  locale,
  content,
}: {
  locale: Locale
  content: SiteContent
}) {
  const pathname = usePathname() || '/'
  const activeKey = routeKeyForPath(pathname)

  const labels: Record<string, string> = {
    services: content.nav.services,
    product: content.nav.product,
    about: content.nav.about,
    lab: content.nav.lab,
    insights: content.nav.insights,
    resources: content.nav.resources,
    contact: content.nav.contact,
  }

  const isActive = (key: string) =>
    key === activeKey ||
    (key === 'services' &&
      ['audit', 'dataPlatforms', 'aiMl', 'agenticAi'].includes(activeKey)) ||
    (key === 'insights' &&
      ['articlePilots', 'articleLakehouse', 'articleContracts'].includes(activeKey))

  return (
    <nav
      aria-label={content.nav.primaryLabel}
      className="hidden items-center gap-7 xl:flex"
    >
      {primaryNav
        .filter((key) => localesFor(key).includes(locale))
        .map((key) => {
        const active = isActive(key)
        return (
          <Link
            key={key}
            href={routes[key][locale]}
            aria-current={active ? 'page' : undefined}
            className={`group relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${
              active ? 'text-bone' : 'text-bone/65 hover:text-bone'
            }`}
            data-track={`nav_${key}`}
          >
            {labels[key]}
            <span
              className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-200 ${
                active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </Link>
        )
      })}
    </nav>
  )
}
