import type { Metadata, Viewport } from 'next'
import { getContent } from './i18n'
import { localeConfig, locales } from './i18n/config'
import { routes } from './i18n/routes'
import type { Locale } from './i18n/types'
import { absoluteUrl, languageAlternates } from './seo'
import { googleSiteVerification, bingSiteVerification, siteUrl } from './site'

export function rootMetadata(locale: Locale): Metadata {
  const content = getContent(locale)
  const homeSeo = content.seo.home
  const url = absoluteUrl(routes.home[locale])
  const image = absoluteUrl(`/og/${locale}.png`)
  const alternateLocale = locales
    .filter((item) => item !== locale)
    .map((item) => localeConfig[item].ogLocale)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: homeSeo.title,
      template: '%s | Mímir Software Factory',
    },
    description: homeSeo.description,
    applicationName: content.brand.name,
    authors: [{ name: content.brand.name, url: siteUrl }],
    creator: content.brand.name,
    publisher: content.brand.name,
    category: 'technology',
    manifest: '/manifest.webmanifest',
    alternates: {
      canonical: url,
      languages: languageAlternates('home'),
    },
    openGraph: {
      title: homeSeo.title,
      description: homeSeo.description,
      url,
      siteName: content.brand.name,
      locale: localeConfig[locale].ogLocale,
      alternateLocale,
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: homeSeo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: homeSeo.title,
      description: homeSeo.description,
      images: [image],
    },
    ...(googleSiteVerification || bingSiteVerification
      ? {
          verification: {
            ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
            ...(bingSiteVerification
              ? { other: { 'msvalidate.01': bingSiteVerification } }
              : {}),
          },
        }
      : {}),
  }
}

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#061225',
  colorScheme: 'light',
}
