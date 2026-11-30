import { describe, expect, it } from 'vitest'
import { dictionaries } from '@/lib/i18n'
import { locales } from '@/lib/i18n/config'
import type { SiteContent } from '@/lib/i18n/types'

/**
 * Structural parity across the three dictionaries. TypeScript enforces the
 * object shape, but not array lengths, unique slugs or accidental omissions
 * introduced through casts, so this test checks the runtime data.
 *
 * The product block is optional and ships in English first; it is excluded
 * from cross-locale parity until the PT/ES translation lands.
 */
function comparable(content: SiteContent): Omit<SiteContent, 'product'> {
  const { product: _product, ...rest } = content
  return rest
}

function shape(
  value: unknown,
  prefix: string,
  out: Map<string, string>,
): Map<string, string> {
  if (Array.isArray(value)) {
    out.set(`${prefix}[]`, String(value.length))
    value.forEach((item, index) => shape(item, `${prefix}[${index}]`, out))
    return out
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      shape(child, prefix ? `${prefix}.${key}` : key, out)
    }
    return out
  }
  out.set(prefix, typeof value)
  return out
}

const reference = shape(comparable(dictionaries.en), '', new Map())

describe('dictionary parity', () => {
  it('builds a non-trivial reference shape', () => {
    expect(reference.size).toBeGreaterThan(300)
  })

  for (const locale of locales.filter((item) => item !== 'en')) {
    it(`${locale} matches the English shape exactly`, () => {
      const actual = shape(comparable(dictionaries[locale]), '', new Map())
      expect([...actual.keys()].sort()).toEqual([...reference.keys()].sort())
      for (const [key, value] of reference) {
        expect(actual.get(key), `${locale}.${key}`).toBe(value)
      }
    })
  }

  it('declares the locale on every dictionary', () => {
    for (const locale of locales) {
      expect(dictionaries[locale].locale).toBe(locale)
    }
  })

  it('ships the product block in English only', () => {
    expect(dictionaries.en.product).toBeTruthy()
    expect(dictionaries.pt.product).toBeUndefined()
    expect(dictionaries.es.product).toBeUndefined()
  })
})

describe('required content per locale', () => {
  const expectedProof = {
    en: ['Data Engineering', 'Platform Engineering', 'Machine Learning', 'Agentic AI'],
    pt: ['Engenharia de Dados', 'Engenharia de Plataforma', 'Machine Learning', 'IA Agêntica'],
    es: ['Ingeniería de Datos', 'Ingeniería de Plataforma', 'Machine Learning', 'IA Agéntica'],
  } as const

  for (const locale of locales) {
    const content = dictionaries[locale]

    it(`${locale}: hero proof covers the four capabilities`, () => {
      expect(content.home.proof).toEqual([...expectedProof[locale]])
    })

    it(`${locale}: services hub and home expose four services`, () => {
      expect(content.home.services.items).toHaveLength(4)
      expect(content.services.hub.items).toHaveLength(4)
      const keys = content.services.hub.items.map((item) => item.key)
      expect(keys).toEqual(['audit', 'dataPlatforms', 'aiMl', 'agenticAi'])
      for (const item of content.services.hub.items) {
        expect(item.deliverables.length).toBeGreaterThanOrEqual(4)
      }
    })

    it(`${locale}: agentic AI detail page is complete`, () => {
      const detail = content.services.agenticAi
      expect(detail.forWho.length).toBeGreaterThanOrEqual(3)
      expect(detail.deliverables.length).toBeGreaterThanOrEqual(5)
      expect(detail.process.length).toBeGreaterThanOrEqual(4)
      expect(detail.outcomes.length).toBeGreaterThanOrEqual(4)
      expect(detail.faqs.length).toBeGreaterThanOrEqual(4)
    })

    it(`${locale}: resource hub has six unique templates`, () => {
      const slugs = content.resources.items.map((item) => item.slug)
      expect(slugs).toHaveLength(6)
      expect(new Set(slugs).size).toBe(6)
      for (const item of content.resources.items) {
        expect(item.title.length).toBeGreaterThan(0)
        expect(item.description.length).toBeGreaterThan(20)
        expect(item.includes.length).toBeGreaterThanOrEqual(4)
      }
    })

    it(`${locale}: insights expose three unique articles`, () => {
      const slugs = content.insights.articles.map((article) => article.slug)
      expect(slugs).toHaveLength(3)
      expect(new Set(slugs).size).toBe(3)
      for (const article of content.insights.articles) {
        expect(article.sections.length).toBeGreaterThanOrEqual(5)
        expect(article.takeaway.length).toBeGreaterThan(0)
      }
    })

    it(`${locale}: navigation includes resources`, () => {
      expect(content.nav.resources.length).toBeGreaterThan(0)
      expect(content.common.download.length).toBeGreaterThan(0)
    })
  }

  it('EN: product content is complete and claim-safe', () => {
    const product = dictionaries.en.product
    expect(product).toBeTruthy()
    expect(product?.pillars).toHaveLength(6)
    expect(product?.lanes).toHaveLength(4)
    expect(product?.lanes.every((lane) => lane.stack.length === 5)).toBe(true)
    expect(product?.solutionLayers).toHaveLength(4)
    expect(product?.repoLayers).toHaveLength(3)
    expect(product?.repoPipeline).toHaveLength(4)
    expect(product?.offers.length).toBeGreaterThanOrEqual(7)
    expect(product?.howSteps).toHaveLength(8)
    expect(product?.faqs.length).toBeGreaterThanOrEqual(4)
    expect(product?.seo.title.length).toBeLessThanOrEqual(65)
    expect(product?.seo.description.length).toBeGreaterThan(50)
    expect(product?.seo.description.length).toBeLessThanOrEqual(180)
  })
})
