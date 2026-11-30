import { describe, expect, it } from 'vitest'
import path from 'node:path'
import {
  ORIGIN,
  OUT,
  exists,
  htmlFiles,
  read,
  routeFor,
  urlToOutFile,
} from './support/helpers.mjs'

function sitemapLocs() {
  return [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
}

describe('sitemap consistency', () => {
  const locs = sitemapLocs()

  it('is substantial and uses the canonical origin', () => {
    expect(locs.length).toBeGreaterThanOrEqual(45)
    expect(locs.every((loc) => loc.startsWith(`${ORIGIN}/`) || loc === `${ORIGIN}/`)).toBe(true)
  })

  it('resolves every sitemap URL to an emitted file', () => {
    const broken = locs.filter((loc) => !urlToOutFile(loc))
    expect(broken).toEqual([])
  })

  it('lists every key route in all three locales', () => {
    const required = [
      `${ORIGIN}/`,
      `${ORIGIN}/pt/`,
      `${ORIGIN}/es/`,
      `${ORIGIN}/services/agentic-ai/`,
      `${ORIGIN}/pt/servicos/ia-agentica/`,
      `${ORIGIN}/es/servicios/ia-agentica/`,
      `${ORIGIN}/resources/`,
      `${ORIGIN}/pt/recursos/`,
      `${ORIGIN}/es/recursos/`,
      `${ORIGIN}/products/data-foundation/`,
      `${ORIGIN}/pt/produtos/data-foundation/`,
      `${ORIGIN}/es/productos/data-foundation/`,
      `${ORIGIN}/insights/data-contracts-in-practice/`,
    ]
    expect(required.filter((url) => !locs.includes(url))).toEqual([])
  })

  it('lists every indexable page emitted by the build', () => {
    const listed = new Set(locs)
    const missing = []
    for (const file of htmlFiles()) {
      const route = routeFor(file)
      if (route === '/404.html' || route === '/_not-found/' || route === '/404/') continue
      const html = read(path.relative(OUT, file))
      if (/name="robots" content="noindex/.test(html)) continue
      const url = route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route}`
      if (!listed.has(url)) missing.push(route)
    }
    expect(missing).toEqual([])
  })

  it('includes hreflang alternates in the sitemap entries', () => {
    const xml = read('sitemap.xml')
    expect(xml).toContain('hreflang="en-AU"')
    expect(xml).toContain('hreflang="pt-BR"')
    expect(xml).toContain('hreflang="es-419"')
    expect(xml).toContain('hreflang="x-default"')
  })

  it('ships robots.txt pointing at the sitemap', () => {
    expect(exists('robots.txt')).toBe(true)
    expect(read('robots.txt')).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`)
  })
})
