#!/usr/bin/env node
/**
 * Render ECharts specifications to SVG at build time using ECharts' native
 * server-side renderer (no browser, no client bundle).
 *
 * Input:  content/charts/*.json  ({ slug, title, description, width, height, option })
 * Output: public/charts/*.svg and content/charts/manifest.json
 *
 * Usage: npm run charts
 */
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import * as echarts from 'echarts'

const ROOT = process.cwd()
const SRC = path.join(ROOT, 'content/charts')
const OUT = path.join(ROOT, 'public/charts')
const MANIFEST = path.join(SRC, 'manifest.json')

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function xmlMeta(svg, title, description) {
  const withRole = svg.replace(/<svg([^>]*)>/, (match, attrs) => {
    const withoutRole = attrs.replace(/\srole="[^"]*"/g, '')
    return `<svg${withoutRole} role="img">`
  })
  return withRole.replace(
    /(<svg[^>]*>)/,
    `$1<title>${escapeXml(title)}</title><desc>${escapeXml(description)}</desc>`,
  )
}

function main() {
  const files = fs
    .readdirSync(SRC)
    .filter((file) => file.endsWith('.json') && file !== 'manifest.json')
    .sort()
  if (files.length === 0) throw new Error(`no chart specs in ${SRC}`)

  fs.mkdirSync(OUT, { recursive: true })
  const manifest = {}

  for (const file of files) {
    const spec = JSON.parse(fs.readFileSync(path.join(SRC, file), 'utf8'))
    if (!spec.slug || !spec.description || !spec.option) {
      throw new Error(`${file}: slug, description and option are required`)
    }
    if (spec.description.length < 20) {
      throw new Error(`${file}: description must be a useful sentence for screen readers`)
    }
    const width = Number(spec.width ?? 720)
    const height = Number(spec.height ?? 460)

    const chart = echarts.init(null, null, { renderer: 'svg', ssr: true, width, height })
    chart.setOption({ animation: false, backgroundColor: 'transparent', ...spec.option })
    const raw = chart.renderToSVGString()
    chart.dispose()

    if (/<script/i.test(raw)) throw new Error(`${file}: rendered SVG contains a script`)
    const svg = xmlMeta(raw, spec.title ?? spec.slug, spec.description)
    fs.writeFileSync(path.join(OUT, `${spec.slug}.svg`), `${svg}\n`)
    manifest[spec.slug] = {
      slug: spec.slug,
      title: spec.title ?? spec.slug,
      description: spec.description,
      width,
      height,
      sha256: createHash('sha256').update(svg).digest('hex'),
    }
    console.log(`chart: ${spec.slug} (${width}x${height})`)
  }

  fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`manifest: ${path.relative(ROOT, MANIFEST)}`)
}

main()
