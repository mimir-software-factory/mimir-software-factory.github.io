import fs from 'node:fs'
import path from 'node:path'

const out = path.join(process.cwd(), 'out')
const publicDir = path.join(process.cwd(), 'public')

if (!fs.existsSync(out)) {
  throw new Error('out/ does not exist. Run next build first.')
}

fs.writeFileSync(path.join(out, '.nojekyll'), '')

const notFoundSource = path.join(publicDir, '404.html')
if (fs.existsSync(notFoundSource)) {
  fs.copyFileSync(notFoundSource, path.join(out, '404.html'))
  fs.mkdirSync(path.join(out, '404'), { recursive: true })
  fs.copyFileSync(notFoundSource, path.join(out, '404', 'index.html'))
}

const required = [
  'index.html',
  'pt/index.html',
  'es/index.html',
  'sitemap.xml',
  'robots.txt',
  'manifest.webmanifest',
]

for (const file of required) {
  if (!fs.existsSync(path.join(out, file))) {
    throw new Error(`Expected static export file is missing: out/${file}`)
  }
}

console.log(`Static export verified (${required.length} required files).`)
