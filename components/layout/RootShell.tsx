import type { ReactNode } from 'react'
import { getContent } from '@/lib/i18n'
import { localeConfig } from '@/lib/i18n/config'
import type { Locale } from '@/lib/i18n/types'
import { fraunces, inter } from '@/lib/fonts'
import { organizationSchema, personSchema } from '@/lib/schema'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SkipLink } from '@/components/layout/SkipLink'
import { Analytics } from '@/components/analytics/Analytics'
import { EventTracker } from '@/components/analytics/EventTracker'
import { JsonLd } from '@/components/seo/JsonLd'

export function RootShell({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  const content = getContent(locale)
  return (
    <html
      lang={localeConfig[locale].htmlLang}
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body className="bg-bone font-sans text-ink antialiased">
        <SkipLink label={content.common.skipToContent} />
        <Header locale={locale} content={content} />
        <main id="main">{children}</main>
        <Footer locale={locale} content={content} />
        <JsonLd
          data={[
            organizationSchema(locale, content.seo.home.description),
            personSchema(locale),
          ]}
        />
        <Analytics />
        <EventTracker locale={locale} />
      </body>
    </html>
  )
}
