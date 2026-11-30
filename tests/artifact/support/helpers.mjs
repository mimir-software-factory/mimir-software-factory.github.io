// Shared helpers for artifact (built export) tests.
//
// These treat `out/` as the system under test and encode the GitHub Pages
// hosting contract:
//   /pt/recursos/        -> out/pt/recursos/index.html
//   /pt/recursos         -> 301 redirect (never a direct 200)
//   /unknown/            -> out/404.html with status 404
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
export const OUT = path.join(ROOT, 'out')
export const ORIGIN =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://mimir-software-factory.github.io'
export const LOCALES = ['en', 'pt', 'es']

if (!fs.existsSync(path.join(OUT, 'index.html'))) {
  throw new Error(
    'artifact tests: out/ is missing or incomplete. Run `npm run build` before `npm run test:artifact`.',
  )
}

export function exists(rel) {
  return fs.existsSync(path.join(OUT, rel))
}

export function read(rel) {
  return fs.readFileSync(path.join(OUT, rel), 'utf8')
}

export function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else acc.push(full)
  }
  return acc
}

export function htmlFiles() {
  return walk(OUT).filter(
    (file) => file.endsWith('.html') && !file.split(path.sep).includes('_next'),
  )
}

export function routeFor(absFile) {
  const rel = path.relative(OUT, absFile).split(path.sep).join('/')
  if (rel === 'index.html') return '/'
  if (rel === '404.html') return '/404.html'
  if (rel === '_not-found/index.html') return '/_not-found/'
  return '/' + rel.replace(/\/index\.html$/, '/')
}

export function urlToOutFile(url, fromRoute = '/') {
  if (!url) return null
  let candidate = url
  if (candidate.startsWith(ORIGIN)) candidate = candidate.slice(ORIGIN.length) || '/'
  if (/^(https?:)?\/\//i.test(candidate)) return null
  if (/^(mailto:|tel:|javascript:|data:|blob:|sms:|#)/i.test(candidate)) return null

  let pathname = candidate.split('#')[0].split('?')[0]
  if (pathname.startsWith(ORIGIN)) pathname = pathname.slice(ORIGIN.length) || '/'
  if (!pathname.startsWith('/')) {
    const baseDir = fromRoute.endsWith('/') ? fromRoute : fromRoute.replace(/[^/]*$/, '')
    pathname = path.posix.normalize(baseDir + pathname)
  }
  try {
    pathname = decodeURIComponent(pathname)
  } catch {
    return null
  }
  if (pathname === '/' || pathname === '') return 'index.html'

  const asFile = pathname.replace(/^\//, '')
  if (pathname.endsWith('/')) {
    return exists(path.join(asFile, 'index.html')) ? `${asFile}index.html` : null
  }
  if (exists(asFile) && fs.statSync(path.join(OUT, asFile)).isDirectory()) {
    return exists(path.join(asFile, 'index.html'))
      ? `${asFile}/index.html`
      : `REDIRECTABLE:${asFile}/`
  }
  return exists(asFile) ? asFile : null
}

export function extractAttrs(html, attr) {
  const re = new RegExp(`\\s${attr}\\s*=\\s*"([^"]*)"`, 'gi')
  const out = []
  let match
  while ((match = re.exec(html))) out.push(match[1])
  return out
}

export function stripScriptsAndStyles(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
}

export function visibleText(html) {
  return stripScriptsAndStyles(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(
    (match) => match[1],
  )
}

export function parseJsonLd(html) {
  return jsonLdBlocks(html).flatMap((block) => {
    const parsed = JSON.parse(block)
    return Array.isArray(parsed) ? parsed : [parsed]
  })
}
