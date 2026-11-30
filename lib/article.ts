import type { Locale, RouteKey } from './i18n/types'
import { getContent } from './i18n'

const articleRouteKeys = [
  'articlePilots',
  'articleLakehouse',
  'articleContracts',
] as const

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

export function articleOgImage(
  routeKey: ArticleRouteKey,
  locale: Locale,
): string {
  const stem =
    routeKey === 'articlePilots'
      ? 'pilots'
      : routeKey === 'articleLakehouse'
        ? 'lakehouse'
        : 'contracts'
  return `/og/articles/${stem}-${locale}.png`
}

export function routeKeyForArticleIndex(index: number): RouteKey {
  return articleRouteKeys[index] ?? 'insights'
}
