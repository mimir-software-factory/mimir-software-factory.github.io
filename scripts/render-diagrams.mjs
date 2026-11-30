#!/usr/bin/env node
/**
 * Render Mermaid diagram sources to brand-themed SVG at build time.
 *
 * Input:  content/diagrams/*.mmd  (with %% title: and %% description: comments)
 * Output: public/diagrams/*.svg and content/diagrams/manifest.json
 *
 * Mermaid needs a DOM, so this uses the Playwright Chromium already required
 * by the test suite. The site itself never ships Mermaid.
 *
 * Usage: npm run diagrams
 */
import { chromium } from '@playwright/test'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

// Kept in sync with lib/diagrams/accessibility.ts, which the app and unit
// tests import. Node cannot import a .ts file without a loader, so the small
// parser is duplicated here rather than adding a runtime dependency.
const DESCRIPTION_RE = /^[ \t]*%%[ \t]*description[ \t]*:[ \t]*(.+?)[ \t]*$/im
const TITLE_RE = /^[ \t]*%%[ \t]*title[ \t]*:[ \t]*(.+?)[ \t]*$/im

function clean(value) {
  if (!value) return undefined
  const text = value.replace(/\s+/g, ' ').trim()
  return text.length > 0 ? text : undefined
}

function extractDiagramAccessibility(code) {
  return {
    title: clean(TITLE_RE.exec(code)?.[1]),
    description: clean(DESCRIPTION_RE.exec(code)?.[1]),
  }
}

function requireDiagramDescription(code) {
  const { description } = extractDiagramAccessibility(code)
  if (!description) {
    throw new Error('Diagram is missing the required "%% description: ..." comment.')
  }
  return description
}

const ROOT = process.cwd()
const SRC = path.join(ROOT, 'content/diagrams')
const OUT = path.join(ROOT, 'public/diagrams')
const MANIFEST = path.join(SRC, 'manifest.json')
const PACKS = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/icons/icon-packs.json'), 'utf8'))
const MERMAID = path.join(ROOT, 'node_modules/mermaid/dist/mermaid.min.js')

const THEME = {
  primaryColor: '#FFFFFF',
  primaryTextColor: '#061225',
  primaryBorderColor: '#155EEF',
  secondaryColor: '#EAF2FF',
  secondaryTextColor: '#061225',
  secondaryBorderColor: '#A9C9FF',
  tertiaryColor: '#F5F8FC',
  tertiaryTextColor: '#061225',
  tertiaryBorderColor: '#D7E0EA',
  lineColor: '#155EEF',
  textColor: '#061225',
  fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
  fontSize: '14px',
  clusterBkg: '#F5F8FC',
  clusterBorder: '#D7E0EA',
  edgeLabelBackground: '#F5F8FC',
  archEdgeColor: '#155EEF',
  archEdgeArrowColor: '#155EEF',
  archGroupBorderColor: '#D7E0EA',
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function validateIcons(code, file) {
  const errors = []
  for (const match of code.matchAll(/\b(logos|mdi|lucide):([a-z0-9-]+)\b/g)) {
    const [token, prefix, name] = match
    const pack = PACKS[prefix]
    if (!pack) {
      errors.push(`${file}: unknown pack in ${token}`)
      continue
    }
    if (!(name in pack.icons)) errors.push(`${file}: icon not in pack: ${token}`)
  }
  if (errors.length > 0) throw new Error(errors.join('\n'))
}

function xmlMeta(svg, title, description) {
  const withRole = svg.replace(/<svg([^>]*)>/, (match, attrs) => {
    const withoutRole = attrs
      .replace(/\srole="[^"]*"/g, '')
      .replace(/\saria-roledescription="[^"]*"/g, '')
    return `<svg${withoutRole} role="img">`
  })
  return withRole.replace(
    /(<svg[^>]*>)/,
    `$1<title>${escapeXml(title)}</title><desc>${escapeXml(description)}</desc>`,
  )
}

function viewBoxSize(svg) {
  const match = svg.match(/viewBox="([^"]+)"/)
  if (!match) return { width: 1200, height: 800 }
  const parts = match[1].trim().split(/\s+/).map(Number)
  if (parts.length !== 4 || parts.some(Number.isNaN)) return { width: 1200, height: 800 }
  return { width: Math.round(parts[2]), height: Math.round(parts[3]) }
}

async function main() {
  const files = fs
    .readdirSync(SRC)
    .filter((file) => file.endsWith('.mmd'))
    .sort()
  if (files.length === 0) throw new Error(`no .mmd sources in ${SRC}`)

  fs.mkdirSync(OUT, { recursive: true })

  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setContent('<!doctype html><html><body><div id="out"></div></body></html>')
  await page.addScriptTag({ path: MERMAID })

  const manifest = {}
  for (const file of files) {
    const slug = file.replace(/\.mmd$/, '')
    const code = fs.readFileSync(path.join(SRC, file), 'utf8')
    const description = requireDiagramDescription(code)
    const { title = slug } = extractDiagramAccessibility(code)
    validateIcons(code, file)

    const raw = await page.evaluate(
      async ({ source, packs, theme, slug: diagramSlug }) => {
        const mermaid = window.mermaid
        if (!mermaid) throw new Error('mermaid did not load')
        mermaid.registerIconPacks(
          Object.entries(packs).map(([name, pack]) => ({ name, icons: pack })),
        )
        mermaid.initialize({
          startOnLoad: false,
          deterministicIds: true,
          deterministicIDSeed: diagramSlug,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: theme,
          flowchart: { useMaxWidth: false, curve: "basis", htmlLabels: false },
          architecture: { useMaxWidth: false },
        })
        const { svg } = await mermaid.render(`d-${diagramSlug}`, source)
        return svg
      },
      { source: code, packs: PACKS, theme: THEME, slug },
    )

    if (/<script/i.test(raw)) throw new Error(`${file}: rendered SVG contains a script`)
    const svg = xmlMeta(raw, title, description)
    const { width, height } = viewBoxSize(svg)
    fs.writeFileSync(path.join(OUT, `${slug}.svg`), `${svg}\n`)
    manifest[slug] = {
      slug,
      title,
      description,
      width,
      height,
      sha256: createHash('sha256').update(svg).digest('hex'),
    }
    console.log(`diagram: ${slug} (${width}x${height})`)
  }

  await browser.close()
  fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`manifest: ${path.relative(ROOT, MANIFEST)}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
