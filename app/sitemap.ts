import type { MetadataRoute } from 'next'
import { localesFor, routes } from '@/lib/i18n/routes'
import type { RouteKey } from '@/lib/i18n/types'
import { absoluteUrl, languageAlternates } from '@/lib/seo'

export const dynamic = 'force-static'

const indexableRoutes: { key: RouteKey; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { key: 'home', priority: 1, changeFrequency: 'monthly' },
  { key: 'services', priority: 0.9, changeFrequency: 'monthly' },
  { key: 'audit', priority: 0.9, changeFrequency: 'monthly' },
  { key: 'dataPlatforms', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'aiMl', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'agenticAi', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'product', priority: 0.9, changeFrequency: 'monthly' },
  { key: 'about', priority: 0.7, changeFrequency: 'yearly' },
  { key: 'lab', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'insights', priority: 0.8, changeFrequency: 'weekly' },
  { key: 'resources', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'caseStudies', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'caseStudyLender', priority: 0.8, changeFrequency: 'yearly' },
  { key: 'articlePilots', priority: 0.7, changeFrequency: 'yearly' },
  { key: 'articleLakehouse', priority: 0.7, changeFrequency: 'yearly' },
  { key: 'articleContracts', priority: 0.7, changeFrequency: 'yearly' },
  { key: 'contact', priority: 0.8, changeFrequency: 'yearly' },
  { key: 'privacy', priority: 0.3, changeFrequency: 'yearly' },
  { key: 'terms', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return indexableRoutes.flatMap(({ key, priority, changeFrequency }) =>
    localesFor(key).map((locale) => ({
      url: absoluteUrl(routes[key][locale]),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: languageAlternates(key),
      },
    })),
  )
}
