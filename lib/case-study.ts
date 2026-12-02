import type { Locale, RouteKey } from './i18n/types'
import { getContent } from './i18n'

const caseStudyRouteKeys = ['caseStudyLender'] as const

export type CaseStudyRouteKey = (typeof caseStudyRouteKeys)[number]

export function caseStudyRouteKeyForSlug(
  locale: Locale,
  slug: string,
): CaseStudyRouteKey | undefined {
  const index = getContent(locale).caseStudies.items.findIndex(
    (item) => item.slug === slug,
  )
  return index >= 0 ? caseStudyRouteKeys[index] : undefined
}

export function caseStudySlugs(locale: Locale): string[] {
  return getContent(locale).caseStudies.items.map((item) => item.slug)
}

export function caseStudyOgImage(
  routeKey: CaseStudyRouteKey,
  locale: Locale,
): string {
  const stem = routeKey === 'caseStudyLender' ? 'lender' : routeKey
  return `/og/case-studies/${stem}-${locale}.png`
}

export function routeKeyForCaseStudyIndex(index: number): RouteKey {
  return caseStudyRouteKeys[index] ?? 'caseStudies'
}
