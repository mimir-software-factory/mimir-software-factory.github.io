import { describe, expect, it } from 'vitest'
import path from 'node:path'
import {
  OUT,
  ORIGIN,
  htmlFiles,
  parseJsonLd,
  read,
  routeFor,
} from './support/helpers.mjs'

const pages = htmlFiles()
  .map((file) => ({ route: routeFor(file), html: read(path.relative(OUT, file)) }))
  .filter(
    (page) =>
      page.route !== '/404.html' &&
      page.route !== '/_not-found/' &&
      page.route !== '/404/',
  )

function typesOf(page) {
  return parseJsonLd(page.html).map((node) => node['@type'])
}

describe('structured data', () => {
  it('publishes Organization and Person on every page', () => {
    const missing = pages
      .filter((page) => {
        const types = typesOf(page)
        return !types.includes('Organization') || !types.includes('Person')
      })
      .map((page) => page.route)
    expect(missing).toEqual([])
  })

  it('publishes WebSite on the three home pages', () => {
    for (const route of ['/', '/pt/', '/es/']) {
      const page = pages.find((item) => item.route === route)
      expect(page, route).toBeTruthy()
      expect(typesOf(page)).toContain('WebSite')
    }
  })

  it('publishes a Service on service detail pages', () => {
    const services = pages.filter((page) =>
      /\/(?:services|servicos|servicios)\/(?!$)/.test(page.route),
    )
    expect(services.length).toBeGreaterThanOrEqual(12)
    for (const page of services) {
      expect(typesOf(page), page.route).toContain('Service')
    }
  })

  it('publishes Article with a social image on every article', () => {
    const listings = new Set(['/insights/', '/pt/artigos/', '/es/articulos/'])
    const detail = pages.filter(
      (page) =>
        /\/insights\/|\/artigos\/|\/articulos\//.test(page.route) &&
        !listings.has(page.route),
    )
    expect(detail.length).toBeGreaterThanOrEqual(9)
    for (const page of detail) {
      const article = parseJsonLd(page.html).find((node) => node['@type'] === 'Article')
      expect(article, page.route).toBeTruthy()
      expect(article.image, page.route).toMatch(/\/og\/articles\//)
      expect(article.author).toBeTruthy()
    }
  })

  it('publishes SoftwareProduct on the product page', () => {
    const page = pages.find((item) => item.route === '/products/data-foundation/')
    expect(page).toBeTruthy()
    const product = parseJsonLd(page.html).find((node) => node['@type'] === 'SoftwareProduct')
    expect(product).toBeTruthy()
    expect(product.name).toBe('data-foundation')
    expect(product.provider['@id']).toMatch(/#organization$/)
    expect(Array.isArray(product.featureList)).toBe(true)
  })

  it('publishes breadcrumbs on every indexable page except the homes', () => {    const missing = pages
      .filter((page) => !['/', '/pt/', '/es/'].includes(page.route))
      .filter((page) => !/name="robots" content="noindex/.test(page.html))
      .filter((page) => page.route !== '/404/')
      .filter((page) => !typesOf(page).includes('BreadcrumbList'))
      .map((page) => page.route)
    expect(missing).toEqual([])
  })

  it('describes the organization with four services and a founder link', () => {
    const home = pages.find((page) => page.route === '/')
    const org = parseJsonLd(home.html).find((node) => node['@type'] === 'Organization')
    expect(org['@id']).toBe(`${ORIGIN}/#organization`)
    expect(org.founder).toEqual({ '@id': `${ORIGIN}/#founder` })
    expect(org.hasOfferCatalog.itemListElement).toHaveLength(4)
    expect(org.sameAs.length).toBeGreaterThanOrEqual(2)
  })

  it('never emits deprecated ProfessionalService or FAQPage types', () => {
    const bad = []
    for (const page of pages) {
      const types = typesOf(page)
      if (types.includes('ProfessionalService') || types.includes('FAQPage')) {
        bad.push(page.route)
      }
    }
    expect(bad).toEqual([])
  })
})
