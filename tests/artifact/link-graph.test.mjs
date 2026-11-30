import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  OUT,
  extractAttrs,
  htmlFiles,
  read,
  routeFor,
  urlToOutFile,
} from './support/helpers.mjs'

describe('internal link graph', () => {
  const files = htmlFiles()

  it('resolves every internal href and src', () => {
    const broken = []
    outer: for (const file of files) {
      const route = routeFor(file)
      const html = read(path.relative(OUT, file))
      for (const attr of ['href', 'src']) {
        for (const raw of extractAttrs(html, attr)) {
          const resolved = urlToOutFile(raw, route)
          if (resolved === null) continue
          if (resolved.startsWith('REDIRECTABLE:')) {
            broken.push(`${route} -> ${raw} (missing trailing slash)`)
          } else if (!fs.existsSync(path.join(OUT, resolved))) {
            broken.push(`${route} -> ${raw}`)
          }
          if (broken.length > 40) break outer
        }
      }
    }
    expect(broken).toEqual([])
  })

  it('links the resource hub to six markdown files per locale', () => {
    const hubs = {
      en: 'resources/index.html',
      pt: 'pt/recursos/index.html',
      es: 'es/recursos/index.html',
    }
    for (const [locale, hub] of Object.entries(hubs)) {
      const html = read(hub)
      const downloads = extractAttrs(html, 'href').filter((href) =>
        new RegExp(`^/resources/${locale}/[a-z0-9-]+\\.xlsx$`).test(href),
      )
      expect(downloads, locale).toHaveLength(6)
    }
  })

  it('does not link to the raw repository files', () => {
    const bad = []
    for (const file of files) {
      const route = routeFor(file)
      const html = read(path.relative(OUT, file))
      for (const href of extractAttrs(html, 'href')) {
        if (/^\/(app|components|lib|scripts)\//.test(href)) bad.push(`${route} -> ${href}`)
      }
    }
    expect(bad).toEqual([])
  })
})
