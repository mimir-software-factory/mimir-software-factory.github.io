import { describe, expect, it } from 'vitest'
import { dictionaries } from '@/lib/i18n'
import { locales } from '@/lib/i18n/config'

interface Entry {
  path: string
  value: string
}

function collectStrings(value: unknown, prefix: string, out: Entry[]): Entry[] {
  if (typeof value === 'string') {
    out.push({ path: prefix, value })
    return out
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${prefix}[${index}]`, out))
    return out
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      collectStrings(child, prefix ? `${prefix}.${key}` : key, out)
    }
  }
  return out
}

const allEntries = Object.fromEntries(
  locales.map((locale) => [locale, collectStrings(dictionaries[locale], '', [])]),
) as Record<(typeof locales)[number], Entry[]>

describe('editorial policy', () => {
  for (const locale of locales) {
    it(`${locale}: contains no em or en dashes`, () => {
      const offenders = allEntries[locale].filter(({ value }) => /[\u2014\u2013]/.test(value))
      expect(offenders.map((entry) => entry.path)).toEqual([])
    })

    it(`${locale}: contains no public prices or currencies`, () => {
      const pricePattern =
        /(?:\$\s?\d|\b(?:AUD|USD|BRL|EUR|GBP)\s?\d|\bR\$\s?\d|\d\s?(?:AUD|USD|BRL|EUR|GBP)\b)/
      const offenders = allEntries[locale].filter(({ value }) => pricePattern.test(value))
      expect(offenders.map((entry) => entry.path)).toEqual([])
    })

    it(`${locale}: contains no placeholder copy`, () => {
      const offenders = allEntries[locale].filter(({ value }) =>
        /\b(?:TODO|FIXME|lorem ipsum|dolor sit amet)\b/.test(value),
      )
      expect(offenders.map((entry) => entry.path)).toEqual([])
    })

    it(`${locale}: has no empty strings`, () => {
      const offenders = allEntries[locale].filter(({ value }) => value.trim().length === 0)
      expect(offenders.map((entry) => entry.path)).toEqual([])
    })
  }
})

describe('search metadata', () => {
  for (const locale of locales) {
    const content = dictionaries[locale]

    it(`${locale}: every SEO title fits the snippet budget`, () => {
      for (const [key, entry] of Object.entries(content.seo)) {
        expect(entry.title.length, `${locale}.seo.${key}.title`).toBeLessThanOrEqual(65)
        expect(entry.title.length, `${locale}.seo.${key}.title`).toBeGreaterThan(10)
      }
    })

    it(`${locale}: every SEO description fits the snippet budget`, () => {
      for (const [key, entry] of Object.entries(content.seo)) {
        expect(entry.description.length, `${locale}.seo.${key}.description`).toBeLessThanOrEqual(
          180,
        )
        expect(entry.description.length, `${locale}.seo.${key}.description`).toBeGreaterThan(50)
      }
    })

    if (content.product) {
      it(`${locale}: product SEO metadata fits the snippet budget`, () => {
        expect(content.product?.seo.title.length).toBeLessThanOrEqual(65)
        expect(content.product?.seo.description.length).toBeLessThanOrEqual(180)
        expect(content.product?.seo.description.length).toBeGreaterThan(50)
      })
    }

    it(`${locale}: article metadata is complete`, () => {
      for (const article of content.insights.articles) {
        expect(article.title.length).toBeLessThanOrEqual(80)
        expect(article.excerpt.length).toBeGreaterThan(40)
        expect(article.excerpt.length).toBeLessThanOrEqual(180)
        expect(article.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    })
  }
})
