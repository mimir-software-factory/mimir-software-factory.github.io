import { describe, expect, it } from 'vitest'
import path from 'node:path'
import {
  OUT,
  exists,
  htmlFiles,
  read,
  routeFor,
  urlToOutFile,
} from './support/helpers.mjs'

const isUtility = (route) =>
  route === '/404.html' || route === '/_not-found/' || route === '/404/'

const pages = htmlFiles()
  .map((file) => ({ route: routeFor(file), html: read(path.relative(OUT, file)) }))
  .filter((page) => !isUtility(page.route))

function meta(html, name) {
  return (
    html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`))?.[1] ??
    html.match(new RegExp(`<meta property="${name}" content="([^"]*)"`))?.[1] ??
    null
  )
}

describe('search metadata', () => {
  it('has unique titles and descriptions', () => {
    const titles = pages.map((page) => page.html.match(/<title>([^<]*)<\/title>/)?.[1])
    const descriptions = pages.map((page) => meta(page.html, 'description'))
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
  })

  it('keeps titles and descriptions within snippet budgets', () => {
    const bad = []
    for (const { route, html } of pages) {
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
      const description = meta(html, 'description') ?? ''
      if (title.length === 0 || title.length > 75) bad.push(`${route}: title ${title.length}`)
      if (description.length < 50 || description.length > 185) {
        bad.push(`${route}: description ${description.length}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('publishes a resolvable Open Graph image and a Twitter card', () => {
    const bad = []
    for (const { route, html } of pages) {
      const image = meta(html, 'og:image')
      const twitter = meta(html, 'twitter:card')
      if (!image) bad.push(`${route}: no og:image`)
      else if (!urlToOutFile(image)) bad.push(`${route}: og:image ${image}`)
      if (twitter !== 'summary_large_image') bad.push(`${route}: twitter=${twitter}`)
    }
    expect(bad).toEqual([])
  })

  it('uses the locale-specific Open Graph locale', () => {
    const expected = { '/pt/': 'pt_BR', '/es/': 'es_LA' }
    for (const [prefix, locale] of Object.entries(expected)) {
      const page = pages.find((item) => item.route === prefix)
      expect(page, prefix).toBeTruthy()
      expect(meta(page.html, 'og:locale')).toBe(locale)
    }
  })

  it('ships every social card referenced by a page', () => {
    const images = new Set(
      pages.map((page) => meta(page.html, 'og:image')).filter(Boolean),
    )
    for (const image of images) {
      const relative = urlToOutFile(image)
      expect(relative, image).toBeTruthy()
      expect(exists(relative), image).toBe(true)
    }
  })
})
