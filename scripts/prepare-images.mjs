import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const source = path.join(root, 'assets/brand/mimir-mark-source.png')
const brandDir = path.join(root, 'public/brand')
const iconDir = path.join(root, 'public/icons')
const ogDir = path.join(root, 'public/og')

const ink = [6, 18, 37]
const bone = [245, 248, 252]

await fs.mkdir(brandDir, { recursive: true })
await fs.mkdir(iconDir, { recursive: true })
await fs.mkdir(ogDir, { recursive: true })

const trimmed = await sharp(source).trim({ threshold: 10 }).png().toBuffer()

async function writeMark(width, filename) {
  await sharp(trimmed)
    .resize({ width, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(brandDir, filename))
}

await writeMark(900, 'mimir-mark.png')
await writeMark(480, 'mimir-mark-480.png')
await writeMark(320, 'mimir-mark-320.png')
await writeMark(240, 'mimir-mark-240.png')
await writeMark(160, 'mimir-mark-160.png')

async function mono(color, filename) {
  const { data, info } = await sharp(trimmed)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0; i < data.length; i += 4) {
    out[i] = color[0]
    out[i + 1] = color[1]
    out[i + 2] = color[2]
    out[i + 3] = data[i + 3]
  }
  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .resize({ width: 900, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(brandDir, filename))
}

await mono(bone, 'mimir-mark-light.png')
await mono(ink, 'mimir-mark-dark.png')

// Smaller WebP versions used by the header and founder card.
await sharp(trimmed)
  .resize({ width: 160 })
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile(path.join(brandDir, 'mimir-mark-160.webp'))

await sharp(path.join(brandDir, 'mimir-mark-light.png'))
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile(path.join(brandDir, 'mimir-mark-light.webp'))

async function icon(size, filename, padding = 0.14) {
  const inner = Math.round(size * (1 - padding * 2))
  const mark = await sharp(trimmed)
    .resize({ width: inner, height: inner, fit: 'inside' })
    .png()
    .toBuffer()
  const meta = await sharp(mark).metadata()
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: '#061225',
    },
  })
    .composite([
      {
        input: mark,
        left: Math.round((size - meta.width) / 2),
        top: Math.round((size - meta.height) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toFile(filename)
}

await icon(512, path.join(root, 'public/icons/icon-512.png'))
await icon(192, path.join(root, 'public/icons/icon-192.png'))
await icon(180, path.join(root, 'app/apple-icon.png'))
await icon(64, path.join(root, 'app/icon.png'), 0.08)
await icon(32, path.join(root, 'public/icons/favicon-32x32.png'), 0.08)
await icon(16, path.join(root, 'public/icons/favicon-16x16.png'), 0.05)

// Build a small multi-size favicon.ico from the PNG icons.
const icoImages = await Promise.all(
  ['favicon-16x16.png', 'favicon-32x32.png'].map(async (name) => {
    const buffer = await fs.readFile(path.join(iconDir, name))
    const meta = await sharp(buffer).metadata()
    return { buffer, width: meta.width, height: meta.height }
  }),
)

const icoHeader = Buffer.alloc(6)
icoHeader.writeUInt16LE(0, 0)
icoHeader.writeUInt16LE(1, 2)
icoHeader.writeUInt16LE(icoImages.length, 4)

let icoOffset = 6 + icoImages.length * 16
const icoEntries = icoImages.map(({ buffer, width, height }) => {
  const entry = Buffer.alloc(16)
  entry.writeUInt8(width >= 256 ? 0 : width, 0)
  entry.writeUInt8(height >= 256 ? 0 : height, 1)
  entry.writeUInt8(0, 2)
  entry.writeUInt8(0, 3)
  entry.writeUInt16LE(1, 4)
  entry.writeUInt16LE(32, 6)
  entry.writeUInt32LE(buffer.length, 8)
  entry.writeUInt32LE(icoOffset, 12)
  icoOffset += buffer.length
  return entry
})

await fs.writeFile(
  path.join(root, 'public/favicon.ico'),
  Buffer.concat([icoHeader, ...icoEntries, ...icoImages.map(({ buffer }) => buffer)]),
)

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

const markOg = await sharp(trimmed).resize({ height: 175 }).png().toBuffer()
const markMeta = await sharp(markOg).metadata()
const markLeft = 1200 - markMeta.width - 54
const markTop = 165

async function writeOg({ file, eyebrow, line1, line2, sub }) {
  const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#061225"/>
  <rect x="0" y="0" width="1200" height="8" fill="#155EEF"/>
  <g opacity="0.10" stroke="#F5F8FC" stroke-width="1">
    <path d="M0 140 H1200 M0 280 H1200 M0 420 H1200 M0 560 H1200"/>
    <path d="M120 0 V630 M320 0 V630 M520 0 V630 M720 0 V630 M920 0 V630 M1120 0 V630"/>
  </g>
  <text x="80" y="118" font-family="DejaVu Sans Mono, monospace" font-size="20" letter-spacing="4" fill="#A9C9FF">${escapeXml(eyebrow)}</text>
  <text x="80" y="286" font-family="DejaVu Serif, serif" font-size="72" font-weight="bold" fill="#F5F8FC">${escapeXml(line1)}</text>
  <text x="80" y="372" font-family="DejaVu Serif, serif" font-size="72" font-weight="bold" fill="#F5F8FC">${escapeXml(line2)}</text>
  <text x="80" y="440" font-family="DejaVu Sans, sans-serif" font-size="26" fill="#B9C7D8">${escapeXml(sub)}</text>
  <text x="80" y="554" font-family="DejaVu Sans, sans-serif" font-size="26" font-weight="bold" fill="#F5F8FC">Mímir Software Factory</text>
  <text x="80" y="592" font-family="DejaVu Sans Mono, monospace" font-size="17" fill="#A9C9FF">DATA &amp; AI ENGINEERING · SYDNEY · BRASIL</text>
</svg>`

  await sharp(Buffer.from(svg))
    .composite([{ input: markOg, left: markLeft, top: markTop }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(ogDir, file))
}

const variants = [
  {
    file: 'en.png',
    eyebrow: 'DATA & AI ENGINEERING · SYDNEY',
    line1: 'AI that makes it',
    line2: 'to production.',
    sub: 'Data platforms, analytics and ML for growing companies.',
  },
  {
    file: 'pt.png',
    eyebrow: 'ENGENHARIA DE DADOS E IA · SYDNEY',
    line1: 'IA que chega',
    line2: 'à produção.',
    sub: 'Plataformas de dados, analytics e ML para empresas em crescimento.',
  },
  {
    file: 'es.png',
    eyebrow: 'INGENIERÍA DE DATOS E IA · SYDNEY',
    line1: 'IA que llega',
    line2: 'a producción.',
    sub: 'Plataformas de datos, analítica y ML para empresas en crecimiento.',
  },
]

for (const variant of variants) {
  await writeOg(variant)
}

await fs.copyFile(path.join(ogDir, 'en.png'), path.join(ogDir, 'default.png'))

// Per-article social cards, so shared links match the topic.
await fs.mkdir(path.join(ogDir, 'articles'), { recursive: true })
await fs.mkdir(path.join(ogDir, 'case-studies'), { recursive: true })

const articleCards = [
  {
    file: 'articles/pilots-en.png',
    eyebrow: 'INSIGHTS · AI DELIVERY',
    line1: 'Why AI pilots stall',
    line2: 'before production.',
    sub: 'The operating model, data contracts and ownership.',
  },
  {
    file: 'articles/pilots-pt.png',
    eyebrow: 'ARTIGOS · ENTREGA DE IA',
    line1: 'Por que pilotos de IA',
    line2: 'param antes da produção.',
    sub: 'Modelo operacional, contratos de dados e responsabilidade.',
  },
  {
    file: 'articles/pilots-es.png',
    eyebrow: 'ARTÍCULOS · ENTREGA DE IA',
    line1: 'Por qué los pilotos',
    line2: 'de IA se estancan.',
    sub: 'Modelo operativo, contratos de datos y responsabilidad.',
  },
  {
    file: 'articles/lakehouse-en.png',
    eyebrow: 'INSIGHTS · DATA PLATFORMS',
    line1: 'A pragmatic lakehouse',
    line2: 'for mid-market teams.',
    sub: 'A few decisions made well, not a platform department.',
  },
  {
    file: 'articles/lakehouse-pt.png',
    eyebrow: 'ARTIGOS · PLATAFORMAS DE DADOS',
    line1: 'Lakehouse pragmático',
    line2: 'para médio porte.',
    sub: 'Poucas decisões bem tomadas, sem departamento de plataforma.',
  },
  {
    file: 'articles/lakehouse-es.png',
    eyebrow: 'ARTÍCULOS · PLATAFORMAS DE DATOS',
    line1: 'Lakehouse pragmático',
    line2: 'para empresas medianas.',
    sub: 'Pocas decisiones bien tomadas, sin departamento de plataforma.',
  },
  {
    file: 'articles/contracts-en.png',
    eyebrow: 'INSIGHTS · DATA PLATFORMS',
    line1: 'Data contracts',
    line2: 'in practice.',
    sub: 'Small agreements that prevent silent failures.',
  },
  {
    file: 'articles/contracts-pt.png',
    eyebrow: 'ARTIGOS · PLATAFORMAS DE DADOS',
    line1: 'Contratos de dados',
    line2: 'na prática.',
    sub: 'Acordos pequenos que evitam falhas silenciosas.',
  },
  {
    file: 'articles/contracts-es.png',
    eyebrow: 'ARTÍCULOS · PLATAFORMAS DE DATOS',
    line1: 'Contratos de datos',
    line2: 'en la práctica.',
    sub: 'Acuerdos pequeños que evitan fallas silenciosas.',
  },
  {
    file: 'agentic-ai-en.png',
    eyebrow: 'SERVICE · AGENTIC AI',
    line1: 'Agents that make it',
    line2: 'to production.',
    sub: 'Scoped tools, guardrails and evaluation.',
  },
  {
    file: 'agentic-ai-pt.png',
    eyebrow: 'SERVIÇO · IA AGÊNTICA',
    line1: 'Agentes que chegam',
    line2: 'à produção.',
    sub: 'Ferramentas restritas, guardrails e avaliação.',
  },
  {
    file: 'agentic-ai-es.png',
    eyebrow: 'SERVICIO · IA AGÉNTICA',
    line1: 'Agentes que llegan',
    line2: 'a producción.',
    sub: 'Herramientas acotadas, guardrails y evaluación.',
  },
  {
    file: 'product-en.png',
    eyebrow: 'PRODUCT · DATA-FOUNDATION',
    line1: 'A governed data',
    line2: 'platform as code.',
    sub: 'data-foundation by Mímir Software Factory.',
  },
  {
    file: 'product-pt.png',
    eyebrow: 'PRODUTO · DATA-FOUNDATION',
    line1: 'Uma plataforma de dados',
    line2: 'governada como código.',
    sub: 'data-foundation by Mímir Software Factory.',
  },
  {
    file: 'product-es.png',
    eyebrow: 'PRODUCTO · DATA-FOUNDATION',
    line1: 'Una plataforma de datos',
    line2: 'gobernada como código.',
    sub: 'data-foundation by Mímir Software Factory.',
  },
  {
    file: 'case-studies/lender-en.png',
    eyebrow: 'CASE STUDY · DATA-FOUNDATION',
    line1: 'From four silos to',
    line2: 'one governed lakehouse.',
    sub: 'A governed platform as code, delivered in the client AWS account.',
  },
  {
    file: 'case-studies/lender-pt.png',
    eyebrow: 'ESTUDO DE CASO · DATA-FOUNDATION',
    line1: 'De quatro silos a um',
    line2: 'lakehouse governado.',
    sub: 'Uma plataforma governada como código, na conta AWS do cliente.',
  },
  {
    file: 'case-studies/lender-es.png',
    eyebrow: 'CASO DE ESTUDIO · DATA-FOUNDATION',
    line1: 'De cuatro silos a un',
    line2: 'lakehouse gobernado.',
    sub: 'Una plataforma gobernada como código, en la cuenta AWS del cliente.',
  },
]

for (const card of articleCards) {
  await writeOg(card)
}

console.log('Brand assets generated.')
