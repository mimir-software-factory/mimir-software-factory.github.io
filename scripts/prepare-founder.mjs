import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const sourceDir = path.join(root, 'assets/founder')
const outputDir = path.join(root, 'public/founder')
const candidates = ['profile.png', 'profile.jpg', 'profile.jpeg', 'profile.webp']

let source = null
for (const name of candidates) {
  try {
    await fs.access(path.join(sourceDir, name))
    source = path.join(sourceDir, name)
    break
  } catch {
    // Try the next candidate.
  }
}

if (!source) {
  console.log(
    `No founder photo found. Add one of ${candidates.join(', ')} to assets/founder/ and run npm run founder.`,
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
