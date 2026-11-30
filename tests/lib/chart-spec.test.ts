import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.join(process.cwd(), 'content/charts')
const specs = fs
  .readdirSync(SRC)
  .filter((file) => file.endsWith('.json') && file !== 'manifest.json')

describe('chart specifications', () => {
  it('ships at least one chart', () => {
    expect(specs.length).toBeGreaterThan(0)
  })

  for (const file of specs) {
    it(`${file}: has an accessible description, title and option`, () => {
      const spec = JSON.parse(fs.readFileSync(path.join(SRC, file), 'utf8'))
      expect(spec.slug).toMatch(/^[a-z0-9-]+$/)
      expect(spec.title.length).toBeGreaterThan(3)
      expect(spec.description.length).toBeGreaterThan(20)
      expect(spec.option).toBeTypeOf('object')
      expect(spec.width).toBeGreaterThan(200)
      expect(spec.height).toBeGreaterThan(100)
    })
  }
})
