import type { Metadata } from 'next'
import { siteUrl } from './site'
import { localeConfig, locales } from './i18n/config'
import { localesFor, routes } from './i18n/routes'
import type { Locale, RouteKey } from './i18n/types'

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString()
}

export function languageAlternates(routeKey: RouteKey): Record<string, string> {
  const available = localesFor(routeKey)
  const alternates: Record<string, string> = {}
  for (const locale of available) {
    alternates[localeConfig[locale].htmlLang] = absoluteUrl(routes[routeKey][locale])
  }
  if (available.includes('en')) {
    alternates['x-default'] = absoluteUrl(routes[routeKey].en)
  }
  return alternates
}

interface PageMetadataOptions {
  locale: Locale
  routeKey: RouteKey
  title: string
  description: string
  image?: string
  absoluteTitle?: boolean
  noindex?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
}

export function pageMetadata({
  locale,
  routeKey,
  title,
  description,
  image,
  absoluteTitle = false,
  noindex = false,
  type = 'website',
  publishedTime,
}: PageMetadataOptions): Metadata {
  const cfg = localeConfig[locale]
  const url = absoluteUrl(routes[routeKey][locale])
  const ogImage = absoluteUrl(image ?? `/og/${locale}.png`)
  const alternateLocale = locales
    .filter((item) => item !== locale)
    .map((item) => localeConfig[item].ogLocale)

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(routeKey),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Mímir Software Factory',
      locale: cfg.ogLocale,
      alternateLocale,
      type,
      ...(type === 'article' && publishedTime
        ? { publishedTime, authors: ['Mímir Software Factory'] }
        : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}
