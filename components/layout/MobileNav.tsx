'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { localesFor, primaryNav, routes } from '@/lib/i18n/routes'
import { siteEmail } from '@/lib/site'
import type { Locale, SiteContent } from '@/lib/i18n/types'
import { LanguageSwitcher } from './LanguageSwitcher'

export function MobileNav({
  locale,
  content,
}: {
  locale: Locale
  content: SiteContent
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const labels: Record<string, string> = {
    services: content.nav.services,
    product: content.nav.product,
    about: content.nav.about,
    lab: content.nav.lab,
    insights: content.nav.insights,
    resources: content.nav.resources,
    contact: content.nav.contact,
  }

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? content.nav.close : content.nav.menu}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 text-bone transition-colors hover:border-accent-light hover:text-accent-light"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain border-t border-bone/10 bg-ink shadow-xl sm:h-[calc(100dvh-5.25rem)] ${
          open ? 'block' : 'hidden'
        }`}
      >
        <nav
          aria-label={content.nav.primaryLabel}
          className="container-page flex h-full flex-col py-5"
        >
          {primaryNav
            .filter((key) => localesFor(key).includes(locale))
            .map((key) => (
            <Link
              key={key}
              href={routes[key][locale]}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-bone/10 py-3.5 font-display text-2xl text-bone transition-colors hover:text-accent-light"
            >
              {labels[key]}
              <ArrowUpRight className="h-4 w-4 text-accent-light" aria-hidden="true" />
            </Link>
          ))}
          <div className="mt-5 flex items-center justify-between gap-4">
            <LanguageSwitcher
              locale={locale}
              label={content.nav.language}
              tone="dark"
            />
            <Link
              href={routes.contact[locale]}
              onClick={() => setOpen(false)}
              className="btn btn-primary"
              data-track="mobile_nav_cta"
            >
              {content.nav.cta}
            </Link>
          </div>

          <div className="mt-auto border-t border-bone/10 pt-6 pb-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone/65">
              {content.footer.location}
            </p>
            <a
              href={`mailto:${siteEmail}`}
              className="mt-2 inline-block text-sm text-bone/60 transition-colors hover:text-bone"
            >
              {siteEmail}
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
