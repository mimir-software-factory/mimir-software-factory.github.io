import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { OUT, walk } from './support/helpers.mjs'

function bytesOf(files) {
  return files.reduce((total, file) => total + fs.statSync(file).size, 0)
}

const files = walk(OUT)
const html = files.filter((file) => file.endsWith('.html'))
const js = files.filter((file) => file.endsWith('.js'))
const css = files.filter((file) => file.endsWith('.css'))
const largest = files.reduce(
  (max, file) => (fs.statSync(file).size > max.size ? { file, size: fs.statSync(file).size } : max),
  { file: '', size: 0 },
)

describe('published weight', () => {
  it('keeps the export under 40 MB across fewer than 1,000 files', () => {
    expect(bytesOf(files)).toBeLessThan(40 * 1024 * 1024)
    expect(files.length).toBeLessThan(1000)
  })

  it('keeps every single file under 1 MB', () => {
    expect(largest.size, largest.file).toBeLessThan(1024 * 1024)
  })

  it('keeps every HTML document under 400 KB', () => {
    const heavy = html
      .map((file) => ({ file, size: fs.statSync(file).size }))
      .filter((entry) => entry.size >= 400 * 1024)
    expect(heavy).toEqual([])
  })

  it('keeps the JavaScript payload under 4 MB', () => {
    expect(bytesOf(js)).toBeLessThan(4 * 1024 * 1024)
  })

  it('keeps the CSS payload under 300 KB', () => {
    expect(bytesOf(css)).toBeLessThan(300 * 1024)
  })

  it('ships the GitHub Pages marker and custom 404', () => {
    expect(fs.existsSync(path.join(OUT, '.nojekyll'))).toBe(true)
    expect(fs.existsSync(path.join(OUT, '404.html'))).toBe(true)
  })
})
