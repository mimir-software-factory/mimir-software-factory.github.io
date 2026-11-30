import { describe, expect, it } from 'vitest'
import {
  articleSchema,
  breadcrumbSchema,
  founderId,
  organizationId,
  organizationSchema,
  personSchema,
  serviceSchema,
  softwareProductSchema,
  websiteId,
  websiteSchema,
} from '@/lib/schema'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { siteUrl } from '@/lib/site'

const locales = ['en', 'pt', 'es'] as const

describe('organization schema', () => {
  for (const locale of locales) {
    const schema = organizationSchema(locale, 'Description')

    it(`${locale}: is an Organization, not a deprecated ProfessionalService`, () => {
      expect(schema['@type']).toBe('Organization')
      expect(JSON.stringify(schema)).not.toContain('ProfessionalService')
      expect(schema['@id']).toBe(organizationId)
    })

    it(`${locale}: references the founder and four services`, () => {
      expect(schema.founder).toEqual({ '@id': founderId })
      expect(schema.hasOfferCatalog.itemListElement).toHaveLength(4)
      expect(schema.hasOfferCatalog.itemListElement.map((item) => item.url)).toContain(
        `${siteUrl}${routes.agenticAi[locale]}`,
      )
    })

    it(`${locale}: declares regions and languages`, () => {
      expect(schema.areaServed.length).toBeGreaterThanOrEqual(3)
      expect(schema.knowsLanguage).toEqual(['en-AU', 'pt-BR', 'es-419'])
      expect(schema.sameAs.length).toBeGreaterThanOrEqual(3)
    })
  }
})

describe('person schema', () => {
  const schema = personSchema('en')
  it('identifies the founder and employer', () => {
    expect(schema['@type']).toBe('Person')
    expect(schema['@id']).toBe(founderId)
    expect(schema.name).toBe('Leandro Alves')
    expect(schema.worksFor).toEqual({ '@id': organizationId })
  })
})

describe('website schema', () => {
  it('publishes the organization', () => {
    const schema = websiteSchema('pt')
    expect(schema['@type']).toBe('WebSite')
    expect(schema['@id']).toBe(websiteId)
    expect(schema.inLanguage).toBe('pt-BR')
    expect(schema.publisher).toEqual({ '@id': organizationId })
  })
})

describe('service schema', () => {
  for (const locale of locales) {
    it(`${locale}: emits a Service for agentic AI`, () => {
      const content = getContent(locale)
      const schema = serviceSchema({
        locale,
        routeKey: 'agenticAi',
        name: content.services.agenticAi.eyebrow,
        description: content.services.agenticAi.intro,
      })
      expect(schema['@type']).toBe('Service')
      expect(schema.url).toBe(`${siteUrl}${routes.agenticAi[locale]}`)
      expect(schema.provider).toEqual({ '@id': organizationId })
      expect(schema.inLanguage).toBe(
        locale === 'en' ? 'en-AU' : locale === 'pt' ? 'pt-BR' : 'es-419',
      )
    })
  }
})

describe('software product schema', () => {
  const schema = softwareProductSchema({
    locale: 'en',
    name: 'data-foundation',
    description: 'A governed data platform as code.',
    features: ['In your accounts', 'Cost known before change'],
  })

  it('is a SoftwareProduct provided by the organization', () => {
    expect(schema['@type']).toBe('SoftwareProduct')
    expect(schema['@id']).toBe(`${siteUrl}${routes.product.en}#product`)
    expect(schema.provider).toEqual({ '@id': organizationId })
    expect(schema.featureList).toHaveLength(2)
    expect(schema.inLanguage).toBe('en-AU')
  })
})

describe('article schema', () => {  it('points at the per-article social image', () => {
    const content = getContent('en')
    const article = content.insights.articles[2]
    const schema = articleSchema(article, 'en', 'articleContracts')
    expect(schema['@type']).toBe('Article')
    expect(schema.image).toBe(`${siteUrl}/og/articles/contracts-en.png`)
    expect(schema.author).toEqual({ '@id': founderId })
    expect(schema.publisher).toEqual({ '@id': organizationId })
  })

  it('never emits deprecated FAQPage markup', () => {
    const content = getContent('en')
    const schema = articleSchema(content.insights.articles[0], 'en', 'articlePilots')
    expect(JSON.stringify(schema)).not.toContain('FAQPage')
  })
})

describe('breadcrumb schema', () => {
  it('numbers items and resolves hrefs', () => {
    const schema = breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services/' },
      { label: 'Agentic AI' },
    ])
    expect(schema.itemListElement).toHaveLength(3)
    expect(schema.itemListElement[0].position).toBe(1)
    expect(schema.itemListElement[1].item).toBe(`${siteUrl}/services/`)
    expect('item' in schema.itemListElement[2]).toBe(false)
  })
})
