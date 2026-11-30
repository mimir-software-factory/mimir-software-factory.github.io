import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { OUT, read } from './support/helpers.mjs'

const manifestPath = path.join(process.cwd(), 'content/charts/manifest.json')

describe('generated charts', () => {
  it('ships the readiness profile SVG and manifest entry', () => {
    expect(fs.existsSync(path.join(OUT, 'charts/readiness-profile.svg'))).toBe(true)
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    const entry = manifest['readiness-profile']
    expect(entry).toBeTruthy()
    expect(entry.description.length).toBeGreaterThan(20)
    expect(entry.width).toBe(720)
    expect(entry.height).toBe(460)
  })

  it('is a parseable SVG with a title, description and no scripts', () => {
    const svg = read('charts/readiness-profile.svg')
    expect(svg).toMatch(/^<svg[\s>]/)
    expect(svg).toContain('<title>')
    expect(svg).toContain('<desc>')
    expect(svg).not.toContain('<script')
    expect(svg).toContain('role="img"')
  })
})
