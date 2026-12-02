import Link from 'next/link'
import { routes } from '@/lib/i18n/routes'
import type { Locale, SiteContent } from '@/lib/i18n/types'
import { DesktopNav } from './DesktopNav'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { MobileNav } from './MobileNav'

export function Header({
  locale,
  content,
}: {
  locale: Locale
  content: SiteContent
}) {
  return (
    <header id="site-header" className="sticky top-0 z-50 bg-ink/95 text-bone backdrop-blur-md">
      <div className="h-0.5 w-full bg-accent/80" />
      <div className="container-page">
        <div className="flex h-[4.5rem] items-center justify-between gap-4 sm:h-20 sm:gap-6">
          <Logo locale={locale} priority />

          <DesktopNav locale={locale} nav={content.nav} />

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden xl:block">
              <LanguageSwitcher
                locale={locale}
                label={content.nav.language}
                tone="dark"
              />
            </div>
            <Link
              href={routes.contact[locale]}
              className="btn btn-primary hidden shrink-0 whitespace-nowrap sm:inline-flex"
              data-track="header_cta"
            >
              {content.nav.cta}
            </Link>
            <Link
              href={routes.contact[locale]}
              className="btn btn-primary px-3 py-2 text-xs sm:hidden"
              data-track="header_cta_mobile"
            >
              {content.nav.contact}
            </Link>
            <MobileNav
              locale={locale}
              nav={content.nav}
              footerLocation={content.footer.location}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
