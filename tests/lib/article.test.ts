import { describe, expect, it } from 'vitest'
import {
  articleOgImage,
  articleRouteKeyForSlug,
  articleSlugs,
  routeKeyForArticleIndex,
} from '@/lib/article'
import { getContent } from '@/lib/i18n'
import { locales } from '@/lib/i18n/config'

describe('article routing', () => {
  for (const locale of locales) {
    it(`${locale}: resolves every article slug to its route key`, () => {
      const slugs = articleSlugs(locale)
      expect(slugs).toHaveLength(3)
      expect(articleRouteKeyForSlug(locale, slugs[0])).toBe('articlePilots')
      expect(articleRouteKeyForSlug(locale, slugs[1])).toBe('articleLakehouse')
      expect(articleRouteKeyForSlug(locale, slugs[2])).toBe('articleContracts')
    })

    it(`${locale}: maps article indexes in the same order`, () => {
      expect(routeKeyForArticleIndex(0)).toBe('articlePilots')
      expect(routeKeyForArticleIndex(1)).toBe('articleLakehouse')
      expect(routeKeyForArticleIndex(2)).toBe('articleContracts')
      expect(routeKeyForArticleIndex(99)).toBe('insights')
    })

    it(`${locale}: uses locale-specific social cards`, () => {
      expect(articleOgImage('articlePilots', locale)).toBe(`/og/articles/pilots-${locale}.png`)
      expect(articleOgImage('articleLakehouse', locale)).toBe(
        `/og/articles/lakehouse-${locale}.png`,
      )
      expect(articleOgImage('articleContracts', locale)).toBe(
        `/og/articles/contracts-${locale}.png`,
      )
    })

    it(`${locale}: dictionary slugs match the route map`, () => {
      expect(getContent(locale).insights.articles.map((item) => item.slug)).toEqual(
        articleSlugs(locale),
      )
    })
  }

  it('returns undefined for an unknown slug', () => {
    expect(articleRouteKeyForSlug('en', 'not-a-real-article')).toBeUndefined()
  })
})
