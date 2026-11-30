import fs from 'node:fs'
import path from 'node:path'

const outDir = path.join(process.cwd(), 'out')

if (!fs.existsSync(outDir)) {
  console.error('out/ not found. Run `npm run build` first.')
  process.exit(1)
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

const files = walk(outDir)
const htmlFiles = files.filter((file) => file.endsWith('.html'))
const errors = []

function resolveTarget(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0]
  if (!clean.startsWith('/')) return null
  const relative = clean.replace(/^\//, '')
  const direct = path.join(outDir, relative)

  if (clean.endsWith('/')) {
    const index = path.join(direct, 'index.html')
    return fs.existsSync(index) ? index : null
  }

  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct
  if (fs.existsSync(path.join(direct, 'index.html'))) return path.join(direct, 'index.html')
  if (fs.existsSync(`${direct}.html`)) return `${direct}.html`
  return null
}

const attrPattern = /(?:href|src)="([^"]+)"/g

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  const page = path.relative(outDir, file)

  for (const match of html.matchAll(attrPattern)) {
    const url = match[1]
    if (!url.startsWith('/') || url.startsWith('//')) continue
    if (url.startsWith('/_next/')) continue
    if (resolveTarget(url) === null) {
      errors.push(`broken link: ${page} -> ${url}`)
    }
  }

  // Indexable pages must declare a canonical URL and both EN/PT/ES alternates.
  if (
    page !== '404.html' &&
    page !== '404/index.html' &&
    !page.startsWith('_next') &&
    !page.startsWith('_not-found')
  ) {
    if (!/<link rel="canonical"/.test(html)) {
      errors.push(`missing canonical: ${page}`)
    }
    const alternates = (html.match(/<link rel="alternate" hrefLang=/g) ?? []).length
    const expectedAlternates = page.startsWith('products/data-foundation/') ? 2 : 4
    if (alternates < expectedAlternates) {
      errors.push(`incomplete hreflang (${alternates}/${expectedAlternates}): ${page}`)
    }
  }

  if (/(?:href|src)="https?:\/\/localhost/.test(html)) {
    errors.push(`localhost URL in ${page}`)
  }
}

// The resources hub links to six markdown files per locale.
for (const locale of ['en', 'pt', 'es']) {
  const dir = path.join(outDir, 'resources', locale)
  if (!fs.existsSync(dir)) {
    errors.push(`missing resources directory: /resources/${locale}/`)
    continue
  }
  const count = fs.readdirSync(dir).filter((name) => name.endsWith('.xlsx')).length
  if (count < 6) {
    errors.push(`expected 6 resource files in /resources/${locale}/, found ${count}`)
  }
}

if (errors.length > 0) {
  console.error(`Integrity check failed with ${errors.length} issue(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(
  `Integrity check passed: ${htmlFiles.length} HTML files, resources present in 3 locales.`,
)
