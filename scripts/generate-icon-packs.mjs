#!/usr/bin/env node
/**
 * Generate the curated Mermaid icon packs and marquee logos.
 *
 * Why curated subsets: the upstream Iconify packs are several megabytes each.
 * The site only needs the icons the diagrams and the technology strip draw, so
 * this script fetches the upstream packs once, keeps an explicit allowlist and
 * emits:
 *
 *   assets/icons/icon-packs.json          build-time icon source
 *   public/brand/logos/*.svg             standalone marquee logos
 *   docs/diagrams/icon-packs.md          authoring catalog
 *
 * The site runtime never touches the network or an Iconify package.
 *
 * Usage: npm run icons
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const ICONIFY = 'https://unpkg.com/@iconify-json'

const PACKS = [
  {
    prefix: 'logos',
    license: 'CC0 1.0 (Gil Barbara)',
    source: 'https://icon-sets.iconify.design/logos/',
    note: 'Colored brand and cloud logos, including every AWS architecture icon.',
    icons: [
      'AWS_ALL',
      'dbt', 'terraform', 'kubernetes', 'postgresql', 'apache-spark', 'databricks', 'snowflake',
      'docker', 'helm', 'github-actions', 'grafana', 'prometheus',
    ],
  },
  {
    prefix: 'mdi',
    license: 'Apache 2.0 (Pictogrammers)',
    source: 'https://icon-sets.iconify.design/mdi/',
    note: 'Monochrome concept glyphs: data, governance, cost, AI and operations.',
    icons: [
      'database', 'database-outline', 'cloud', 'server', 'server-network', 'shield-lock',
      'shield-check', 'key', 'lock', 'account-group', 'chart-line', 'chart-bar', 'chart-pie',
      'chart-timeline-variant', 'robot', 'robot-outline', 'brain', 'lightning-bolt', 'lan',
      'swap-horizontal', 'cog', 'monitor-dashboard', 'alert-circle', 'check-decagram',
      'folder-network', 'api', 'connection', 'source-branch', 'sitemap', 'memory', 'harddisk',
      'email', 'web', 'webhook', 'timer', 'calendar-clock', 'cash', 'cash-multiple',
      'magnify', 'filter', 'download', 'upload', 'cloud-upload', 'cloud-download',
      'backup-restore', 'lifebuoy', 'bug', 'test-tube', 'text-box-check', 'refresh', 'sync',
      'lock-open', 'certificate', 'file-document', 'file-chart', 'file-code', 'table',
      'table-large', 'grid', 'view-dashboard', 'layers', 'layers-triple', 'graph',
      'shield-account', 'account-key', 'chart-donut', 'chart-box', 'chart-scatter-plot',
    ],
  },
  {
    prefix: 'lucide',
    license: 'ISC',
    source: 'https://icon-sets.iconify.design/lucide/',
    note: 'Matches the icon family the UI uses (lucide-react).',
    icons: [
      'database', 'cloud', 'server', 'shield', 'shield-check', 'key', 'lock', 'users',
      'chart-line', 'chart-column', 'chart-pie', 'bot', 'brain', 'cpu', 'network',
      'git-branch', 'workflow', 'monitor', 'folder-tree', 'hard-drive', 'mail', 'globe',
      'webhook', 'timer', 'clock', 'calendar', 'dollar-sign', 'tag', 'search', 'filter',
      'download', 'upload', 'refresh-cw', 'lock-open', 'file-text', 'file-code', 'table',
      'layout-grid', 'layers', 'share-2', 'activity', 'zap', 'gauge', 'route', 'terminal',
      'code', 'box', 'package', 'container', 'boxes', 'cog', 'circle-check', 'list-checks',
      'test-tube', 'flask-conical', 'bug', 'play', 'arrow-right-left', 'badge-check',
      'book-open', 'lightbulb', 'compass', 'map',
    ],
  },
]

/** Standalone logos for the technology strip. */
const MARQUEE = [
  { file: 'aws', icon: 'aws', label: 'AWS' },
  { file: 'dbt', icon: 'dbt', label: 'dbt Core' },
  { file: 'terraform', icon: 'terraform', label: 'Terraform' },
  { file: 'kubernetes', icon: 'kubernetes', label: 'Kubernetes' },
  { file: 'postgresql', icon: 'postgresql', label: 'PostgreSQL' },
  { file: 'spark', icon: 'apache-spark', label: 'Apache Spark' },
  { file: 'databricks', icon: 'databricks', label: 'Databricks' },
  { file: 'snowflake', icon: 'snowflake', label: 'Snowflake' },
]

/** Icons referenced directly by the hand-composed product architecture SVG. */
const DIAGRAM_ICONS = [
  'logos:aws-rds',
  'logos:aws-glue',
  'logos:aws-s3',
  'logos:aws-athena',
  'logos:aws-redshift',
  'logos:aws-quicksight',
  'logos:aws-bedrock',
  'logos:aws-lake-formation',
  'logos:kubernetes',
  'logos:databricks',
  'mdi:cloud',
  'mdi:folder-network',
  'mdi:sync',
  'mdi:upload',
  'mdi:server',
  'mdi:database',
  'mdi:layers',
  'mdi:table-large',
  'mdi:chart-line',
  'mdi:brain',
  'mdi:robot',
  'lucide:git-branch',
  'mdi:timer',
  'mdi:shield-lock',
  'mdi:shield-check',
  'mdi:check-decagram',
  'mdi:account-key',
  'mdi:cash',
]

async function fetchPack(prefix) {
  const response = await fetch(`${ICONIFY}/${prefix}@1/icons.json`)
  if (!response.ok) throw new Error(`${prefix}: HTTP ${response.status}`)
  return response.json()
}

function selectIcons(upstream, allowlist) {
  const available = upstream.icons ?? {}
  const wanted = allowlist.includes('AWS_ALL')
    ? [...Object.keys(available).filter((name) => name.startsWith('aws')), ...allowlist]
    : allowlist
  const seen = new Set()
  const icons = {}
  const missing = []
  for (const name of [...wanted].sort()) {
    if (name === 'AWS_ALL') continue
    if (!(name in available)) {
      missing.push(name)
      continue
    }
    if (seen.has(name)) continue
    seen.add(name)
    icons[name] = available[name]
  }
  return { icons, missing }
}

function svgFor(icon, width, height) {
  const w = icon.width ?? width
  const h = icon.height ?? height
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${icon.body}</svg>\n`
}

function catalogMarkdown(packs) {
  const lines = [
    '# Icon pack catalog (generated)',
    '',
    '> Generated by `npm run icons`. Do not edit by hand.',
    '',
    'Author syntax: `pack:name`, for example `service s3(logos:aws-s3)[S3]`.',
    'Mermaid renders a blank tile for an unknown name, so copy names exactly',
    'from this page. The renderer also validates every token against the pack.',
    '',
  ]
  for (const pack of packs) {
    lines.push(`## ${pack.prefix} (${pack.info.license})`)
    lines.push('')
    lines.push(pack.info.note)
    lines.push('')
    lines.push(`Source: <${pack.info.source}>`)
    lines.push('')
    lines.push(`${Object.keys(pack.icons).length} icons:`)
    lines.push('')
    for (const name of Object.keys(pack.icons)) lines.push(`- \`${pack.prefix}:${name}\``)
    lines.push('')
  }
  return `${lines.join('\n')}\n`
}

async function main() {
  const packs = []
  for (const definition of PACKS) {
    const upstream = await fetchPack(definition.prefix)
    const { icons, missing } = selectIcons(upstream, definition.icons)
    if (missing.length > 0) {
      console.warn(`${definition.prefix}: skipped missing icons: ${missing.join(', ')}`)
    }
    packs.push({
      prefix: definition.prefix,
      info: {
        name: `${definition.prefix} (curated subset)`,
        license: definition.license,
        source: definition.source,
        note: definition.note,
      },
      width: upstream.width ?? 24,
      height: upstream.height ?? 24,
      icons,
    })
    console.log(`${definition.prefix}: ${Object.keys(icons).length} icons`)
  }

  const logos = packs.find((pack) => pack.prefix === 'logos')
  if (!logos) throw new Error('logos pack missing')

  const runtime = Object.fromEntries(packs.map((pack) => [pack.prefix, pack]))
  const runtimePath = path.join(ROOT, 'assets/icons/icon-packs.json')
  fs.mkdirSync(path.dirname(runtimePath), { recursive: true })
  fs.writeFileSync(runtimePath, `${JSON.stringify(runtime)}\n`)

  const logoDir = path.join(ROOT, 'public/brand/logos')
  fs.mkdirSync(logoDir, { recursive: true })
  const marqueeManifest = []
  for (const entry of MARQUEE) {
    const icon = logos.icons[entry.icon]
    if (!icon) throw new Error(`marquee icon missing from logos pack: ${entry.icon}`)
    fs.writeFileSync(path.join(logoDir, `${entry.file}.svg`), svgFor(icon, logos.width, logos.height))
    marqueeManifest.push(entry)
  }
  fs.mkdirSync(path.join(ROOT, 'content'), { recursive: true })
  fs.writeFileSync(
    path.join(ROOT, 'content/logos.json'),
    `${JSON.stringify(marqueeManifest, null, 2)}\n`,
  )
  const iconDir = path.join(ROOT, 'public/brand/icons')
  fs.mkdirSync(iconDir, { recursive: true })
  for (const token of DIAGRAM_ICONS) {
    const [prefix, name] = token.split(':')
    const pack = packs.find((entry) => entry.prefix === prefix)
    const icon = pack?.icons[name]
    if (!pack || !icon) throw new Error(`diagram icon missing: ${token}`)
    fs.writeFileSync(
      path.join(iconDir, `${prefix}-${name}.svg`),
      svgFor(icon, pack.width, pack.height),
    )
  }

  const catalogPath = path.join(ROOT, 'docs/diagrams/icon-packs.md')
  fs.mkdirSync(path.dirname(catalogPath), { recursive: true })
  fs.writeFileSync(catalogPath, catalogMarkdown(packs))

  const bytes = fs.statSync(runtimePath).size
  const total = packs.reduce((sum, pack) => sum + Object.keys(pack.icons).length, 0)
  console.log(`${total} icons · ${(bytes / 1024).toFixed(1)} KB → ${runtimePath}`)
  if (bytes > 700 * 1024) {
    throw new Error(`icon pack is ${(bytes / 1024).toFixed(1)} KB; trim the allowlists to stay under 700 KB`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
