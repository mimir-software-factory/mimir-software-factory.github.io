#!/usr/bin/env node
// Zero-dependency static server mirroring the GitHub Pages contract for out/.
//
//   GET /pt/recursos/    -> out/pt/recursos/index.html (200)
//   GET /pt/recursos     -> 301 redirect to /pt/recursos/
//   GET /unknown/        -> out/404.html (404)
//
// Using `npx serve` would introduce unpinned code and different clean-URL and
// 404 semantics, so tests would validate a contract the site is not deployed
// under.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.cwd(), process.argv[2] || 'out')
const port = Number(process.argv[3] || process.env.PORT || 4320)
const host = process.argv[4] || process.env.HOST || '127.0.0.1'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.webmanifest': 'application/manifest+json',
}

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error(`static-server: ${root} is missing index.html. Run \`npm run build\` first.`)
  process.exit(1)
}

function resolveSafe(urlPathname) {
  let pathname
  try {
    pathname = decodeURIComponent(urlPathname)
  } catch {
    return null
  }
  const resolved = path.resolve(root, '.' + path.posix.normalize(pathname))
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null
  return resolved
}

function lookup(filePath) {
  const stat = fs.existsSync(filePath) ? fs.statSync(filePath) : null
  if (stat?.isDirectory()) {
    const index = path.join(filePath, 'index.html')
    return fs.existsSync(index) ? index : null
  }
  return stat?.isFile() ? filePath : null
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  const isRoot = url.pathname === '/'

  if (!isRoot && !path.posix.extname(url.pathname) && !url.pathname.endsWith('/')) {
    const target = resolveSafe(url.pathname)
    if (target && fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      res.writeHead(301, { Location: url.pathname + '/' + url.search })
      res.end()
      return
    }
  }

  const filePath = resolveSafe(isRoot ? '/index.html' : url.pathname)
  const entry = filePath ? lookup(filePath) : null

  if (!entry) {
    const notFound = path.join(root, '404.html')
    const body = fs.existsSync(notFound)
      ? fs.readFileSync(notFound)
      : Buffer.from('404 Not Found')
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Length': body.length,
    })
    if (req.method === 'HEAD') res.end()
    else res.end(body)
    return
  }

  const body = fs.readFileSync(entry)
  const type = MIME[path.extname(entry).toLowerCase()] || 'application/octet-stream'
  res.writeHead(200, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'Content-Length': body.length,
  })
  if (req.method === 'HEAD') res.end()
  else res.end(body)
})

server.listen(port, host, () => {
  console.log(`static-server: listening on http://${host}:${port} (root: ${root})`)
})

process.on('SIGTERM', () => server.close(() => process.exit(0)))
process.on('SIGINT', () => server.close(() => process.exit(0)))
