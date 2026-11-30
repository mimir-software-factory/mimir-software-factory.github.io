import { describe, expect, it } from 'vitest'
import ExcelJS from 'exceljs'
import fs from 'node:fs'
import path from 'node:path'
import { OUT, exists } from './support/helpers.mjs'

const SLUGS = [
  'audit-readiness-checklist',
  'data-platform-readiness',
  'ai-use-case-scoring',
  'llm-evaluation-checklist',
  'data-contract-template',
  'architecture-decision-record',
]

const BYLINE = 'data-foundation by Mímir Software Factory'

describe('downloadable Excel resources', () => {
  for (const locale of ['en', 'pt', 'es']) {
    it(`${locale}: ships all six workbooks`, () => {
      for (const slug of SLUGS) {
        expect(exists(`resources/${locale}/${slug}.xlsx`), `${locale}/${slug}`).toBe(true)
      }
    })

    it(`${locale}: every workbook is a valid, branded, useful file`, async () => {
      for (const slug of SLUGS) {
        const file = path.join(OUT, 'resources', locale, `${slug}.xlsx`)
        const buffer = fs.readFileSync(file)
        expect(buffer.subarray(0, 2).toString(), `${locale}/${slug}: zip magic`).toBe('PK')
        const size = fs.statSync(file).size
        expect(size, `${locale}/${slug}: size`).toBeGreaterThan(4000)
        expect(size, `${locale}/${slug}: size cap`).toBeLessThan(200 * 1024)

        const workbook = new ExcelJS.Workbook()
        await workbook.xlsx.readFile(file)
        expect(workbook.worksheets.length, `${locale}/${slug}: sheets`).toBeGreaterThanOrEqual(3)
        const cover = workbook.worksheets[0]
        expect(String(cover.getCell('C1').value), `${locale}/${slug}: byline`).toBe(BYLINE)
        const template = workbook.worksheets[workbook.worksheets.length - 1]
        expect(template.rowCount, `${locale}/${slug}: template rows`).toBeGreaterThan(5)
      }
    })
  }

  it('keeps the Markdown source files in the repository', () => {
    for (const locale of ['en', 'pt', 'es']) {
      for (const slug of SLUGS) {
        expect(exists(`resources/${locale}/${slug}.md`), `${locale}/${slug}.md`).toBe(true)
      }
    }
  })

  it('does not publish Markdown download links', () => {
    const html = fs.readFileSync(path.join(OUT, 'resources/index.html'), 'utf8')
    expect(html).not.toMatch(/resources\/[a-z]{2}\/[a-z0-9-]+\.md/)
    expect(html).toMatch(/resources\/en\/[a-z0-9-]+\.xlsx/)
  })
})
