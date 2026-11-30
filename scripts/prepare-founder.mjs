import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const outputDir = path.join(root, 'public/founder')

// Accepted source locations, in priority order. `assets/team/leandro.png` is
// the canonical founder photo; the `assets/founder/profile.*` names remain as
// a fallback for anyone who follows the older instructions.
const candidates = [
  'assets/team/leandro.png',
  'assets/team/leandro.jpg',
  'assets/team/leandro.jpeg',
  'assets/team/leandro.webp',
  'assets/founder/profile.png',
  'assets/founder/profile.jpg',
  'assets/founder/profile.jpeg',
  'assets/founder/profile.webp',
]

let source = null
for (const relative of candidates) {
  try {
    await fs.access(path.join(root, relative))
    source = path.join(root, relative)
    break
  } catch {
    // Try the next candidate.
  }
}

if (!source) {
  console.log(
    `No founder photo found. Add assets/team/leandro.png (or one of ${candidates.join(', ')}) and run npm run founder.`,
  )
  process.exit(0)
}

await fs.mkdir(outputDir, { recursive: true })

await sharp(source)
  .rotate()
  .resize({ width: 640, height: 640, fit: 'cover', position: 'attention' })
  .webp({ quality: 88 })
  .toFile(path.join(outputDir, 'profile.webp'))

console.log('Founder photo written to public/founder/profile.webp (640x640).')
