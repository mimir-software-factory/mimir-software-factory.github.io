import { describe, expect, it } from 'vitest'
import {
  articleSlugs,
  localesFor,
  normalizePath,
  pathToRouteKey,
  primaryNav,
  routeKeyForPath,
  routes,
} from '@/lib/i18n/routes'
import { locales } from '@/lib/i18n/config'
import type { RouteKey } from '@/lib/i18n/types'

const keys = Object.keys(routes) as RouteKey[]

describe('localized route map', () => {
  it('defines every route for every locale', () => {
    expect(keys.length).toBeGreaterThanOrEqual(17)
    for (const key of keys) {
      for (const locale of locales) {
        const path = routes[key][locale]
        expect(path, `${key}.${locale}`).toMatch(/^\//)
        expect(path.endsWith('/'), `${key}.${locale}`).toBe(true)
      }
    }
  })

  it('has no duplicate path within a locale', () => {
    for (const locale of locales) {
      const paths = keys.map((key) => routes[key][locale])
      expect(new Set(paths).size, locale).toBe(paths.length)
    }
  })

  it('exposes the new services and resource hub routes', () => {
    expect(routes.agenticAi.en).toBe('/services/agentic-ai/')
    expect(routes.agenticAi.pt).toBe('/pt/servicos/ia-agentica/')
    expect(routes.agenticAi.es).toBe('/es/servicios/ia-agentica/')
    expect(routes.resources.en).toBe('/resources/')
    expect(routes.resources.pt).toBe('/pt/recursos/')
    expect(routes.resources.es).toBe('/es/recursos/')
    expect(routes.product.en).toBe('/products/data-foundation/')
  })

  it('publishes the product in every locale', () => {
    expect(localesFor('product')).toEqual(['en', 'pt', 'es'])
    expect(localesFor('home')).toEqual(['en', 'pt', 'es'])
  })

  it('keeps article slugs unique across locales', () => {
    for (const group of Object.values(articleSlugs)) {
      const values = Object.values(group)
      expect(new Set(values).size).toBe(values.length)
    }
  })

  it('includes resources, the product and case studies in primary navigation', () => {
    expect(primaryNav).toContain('resources')
    expect(primaryNav).toContain('product')
    expect(primaryNav).toContain('services')
    expect(primaryNav).toContain('caseStudies')
    expect(primaryNav).not.toContain('lab')
  })
})

describe('path helpers', () => {
  it('normalises missing leading and trailing slashes', () => {
    expect(normalizePath('')).toBe('/')
    expect(normalizePath('pt')).toBe('/pt/')
    expect(normalizePath('/pt')).toBe('/pt/')
    expect(normalizePath('/pt/')).toBe('/pt/')
  })

  it('maps every route path back to its key', () => {
    for (const key of keys) {
      for (const locale of locales) {
        expect(pathToRouteKey[normalizePath(routes[key][locale])]).toBe(key)
        expect(routeKeyForPath(routes[key][locale])).toBe(key)
      }
    }
  })

  it('falls back to home for unknown paths', () => {
    expect(routeKeyForPath('/does-not-exist/')).toBe('home')
  })
})
