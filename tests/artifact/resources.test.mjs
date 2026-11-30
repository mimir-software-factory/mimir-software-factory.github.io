import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { OUT, exists, read } from './support/helpers.mjs'

const SLUGS = [
  'audit-readiness-checklist',
  'data-platform-readiness',
  'ai-use-case-scoring',
  'llm-evaluation-checklist',
  'data-contract-template',
  'architecture-decision-record',
]

describe('downloadable resources', () => {
  for (const locale of ['en', 'pt', 'es']) {
    it(`${locale}: ships all six templates`, () => {
      for (const slug of SLUGS) {
        expect(exists(`resources/${locale}/${slug}.md`), `${locale}/${slug}`).toBe(true)
      }
    })

    it(`${locale}: each template is a useful, non-empty document`, () => {
      for (const slug of SLUGS) {
        const text = read(`resources/${locale}/${slug}.md`)
        expect(text.length, `${locale}/${slug}`).toBeGreaterThan(500)
        expect(text.startsWith('# '), `${locale}/${slug}: heading`).toBe(true)
        expect(text, `${locale}/${slug}: attribution`).toContain('Mímir Software Factory')
        expect(text, `${locale}/${slug}: dashes`).not.toMatch(/[\u2014\u2013]/)
        expect(text, `${locale}/${slug}: placeholders`).not.toMatch(/\b(?:TODO|FIXME|lorem ipsum)\b/)
      }
    })
  }

  it('keeps every download link inside the build', () => {
    const files = fs.readdirSync(path.join(OUT, 'resources'))
    expect(files).toContain('en')
    expect(files).toContain('pt')
    expect(files).toContain('es')
  })
})
