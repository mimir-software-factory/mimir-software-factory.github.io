import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { OUT, read } from './support/helpers.mjs'

const manifestPath = path.join(process.cwd(), 'content/diagrams/manifest.json')

describe('generated diagrams', () => {
  it('ships the product architecture SVG and manifest entry', () => {
    expect(fs.existsSync(path.join(OUT, 'diagrams/product-architecture.svg'))).toBe(true)
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    const entry = manifest['product-architecture']
    expect(entry).toBeTruthy()
    expect(entry.description.length).toBeGreaterThan(20)
    expect(entry.width).toBeGreaterThan(200)
    expect(entry.height).toBeGreaterThan(100)
  })

  it('is a parseable SVG with a title and description', () => {
    const svg = read('diagrams/product-architecture.svg')
    expect(svg).toMatch(/^<svg[\s>]/)
    expect(svg).toContain('<title>')
    expect(svg).toContain('<desc>')
    expect(svg).not.toContain('<script')
    expect(svg).toContain('role="img"')
  })

  it('has a manifest entry for every SVG on disk', () => {
    const dir = path.join(OUT, 'diagrams')
    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.svg'))
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    for (const file of files) {
      expect(manifest[file.replace(/\.svg$/, '')], file).toBeTruthy()
    }
  })
})
