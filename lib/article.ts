import type { Locale, RouteKey } from './i18n/types'
import { getContent } from './i18n'

const articleRouteKeys = ['articlePilots', 'articleLakehouse'] as const

export type ArticleRouteKey = (typeof articleRouteKeys)[number]

export function articleRouteKeyForSlug(
  locale: Locale,
  slug: string,
): ArticleRouteKey | undefined {
  const index = getContent(locale).insights.articles.findIndex(
    (article) => article.slug === slug,
  )
  return index >= 0 ? articleRouteKeys[index] : undefined
}

export function articleSlugs(locale: Locale): string[] {
  return getContent(locale).insights.articles.map((article) => article.slug)
}

export function routeKeyForArticleIndex(index: number): RouteKey {
  return articleRouteKeys[index] ?? 'insights'
}
