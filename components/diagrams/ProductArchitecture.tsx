const INK = '#061225'
const SLATE = '#4F5F73'
const ACCENT = '#155EEF'
const ACCENT_DARK = '#0B3FA8'
const LINE = '#D7E0EA'
const SILVER = '#F5F8FC'
const TILE = '#F9FBFD'

const FONT = 'Inter, ui-sans-serif, system-ui, sans-serif'

interface Tile {
  icon: string
  label: string
}

interface Column {
  number: string
  title: string
  x: number
  width: number
  tiles: Tile[]
}

const columns: Column[] = [
  {
    number: '01',
    title: 'Sources',
    x: 24,
    width: 250,
    tiles: [
      { icon: 'logos-aws-rds', label: 'Application DB' },
      { icon: 'mdi-cloud', label: 'SaaS tools' },
      { icon: 'mdi-folder-network', label: 'Files' },
    ],
  },
  {
    number: '02',
    title: 'Ingestion',
    x: 306,
    width: 250,
    tiles: [
      { icon: 'logos-aws-glue', label: 'Zero-ETL' },
      { icon: 'mdi-sync', label: 'dlt jobs' },
      { icon: 'mdi-upload', label: 'File landing' },
    ],
  },
  {
    number: '03',
    title: 'Lakehouse',
    x: 588,
    width: 300,
    tiles: [
      { icon: 'logos-aws-s3', label: 'Raw zone' },
      { icon: 'mdi-table-large', label: 'Curated layer' },
      { icon: 'mdi-chart-line', label: 'Governed metrics' },
    ],
  },
  {
    number: '04',
    title: 'Serving',
    x: 920,
    width: 256,
    tiles: [
      { icon: 'logos-aws-athena', label: 'Athena' },
      { icon: 'logos-aws-redshift', label: 'Redshift' },
      { icon: 'logos-aws-quicksight', label: 'BI' },
      { icon: 'logos-aws-bedrock', label: 'Assistant' },
    ],
  },
]

const controls: Tile[] = [
  { icon: 'mdi-timer', label: 'Orchestration' },
  { icon: 'mdi-shield-lock', label: 'Policy as code' },
  { icon: 'mdi-check-decagram', label: 'Quality checks' },
  { icon: 'mdi-account-key', label: 'Access and residency' },
  { icon: 'mdi-cash', label: 'Cost gate' },
]

function Tile({ icon, label, x, y, width, height }: Tile & { x: number; y: number; width: number; height: number }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="8" fill={TILE} stroke={LINE} />
      <image
        href={`/brand/icons/${icon}.svg`}
        x={x + 14}
        y={y + (height - 24) / 2}
        width="24"
        height="24"
      />
      <text
        x={x + 50}
        y={y + height / 2 + 4}
        fill={INK}
        fontFamily={FONT}
        fontSize="12.5"
        fontWeight="500"
      >
        {label}
      </text>
    </g>
  )
}

export function ProductArchitecture({
  caption,
  className = '',
}: {
  caption: string
  className?: string
}) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-line bg-paper ${className}`}>
      <svg
        viewBox="0 0 1200 660"
        className="h-auto w-full"
        role="img"
        aria-labelledby="product-architecture-title product-architecture-desc"
      >
        <title id="product-architecture-title">data-foundation architecture</title>
        <desc id="product-architecture-desc">
          Sources flow through ingestion into a raw zone, a curated layer and governed metrics,
          then serve BI and a read-only assistant. Orchestration runs the pipeline, and data
          governance applies policy, quality, access, residency and cost controls across every
          layer.
        </desc>

        <defs>
          <marker id="arch-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill={ACCENT} />
          </marker>
        </defs>

        {columns.map((column) => {
          const tileHeight = column.tiles.length === 4 ? 52 : 58
          const gap = 10
          const startY = column.tiles.length === 4 ? 74 : 84
          return (
            <g key={column.title}>
              <rect
                x={column.x}
                y="24"
                width={column.width}
                height="330"
                rx="12"
                fill="#FFFFFF"
                stroke={LINE}
              />
              <rect
                x={column.x}
                y="24"
                width={column.width}
                height="42"
                rx="12"
                fill={SILVER}
              />
              <rect x={column.x} y="54" width={column.width} height="12" fill={SILVER} />
              <text
                x={column.x + 18}
                y="51"
                fill={INK}
                fontFamily={FONT}
                fontSize="13"
                fontWeight="700"
              >
                {column.title}
              </text>
              <text
                x={column.x + column.width - 18}
                y="51"
                textAnchor="end"
                fill={SLATE}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="9.5"
                letterSpacing="1.4"
              >
                {column.number}
              </text>
              {column.tiles.map((tile, index) => (
                <Tile
                  key={tile.label}
                  {...tile}
                  x={column.x + 16}
                  y={startY + index * (tileHeight + gap)}
                  width={column.width - 32}
                  height={tileHeight}
                />
              ))}
            </g>
          )
        })}

        {[274, 556, 888].map((x) => (
          <line
            key={x}
            x1={x}
            y1="190"
            x2={x + 32}
            y2="190"
            stroke={ACCENT}
            strokeWidth="1.6"
            markerEnd="url(#arch-arrow)"
          />
        ))}

        <rect
          x="24"
          y="386"
          width="1152"
          height="240"
          rx="14"
          fill={SILVER}
          stroke={LINE}
          strokeDasharray="6 5"
        />
        <text
          x="48"
          y="424"
          fill={INK}
          fontFamily={FONT}
          fontSize="15"
          fontWeight="700"
        >
          Orchestration and data governance
        </text>
        <text x="48" y="445" fill={SLATE} fontFamily={FONT} fontSize="11">
          Applied across every layer, before and after every change.
        </text>

        {controls.map((control, index) => (
          <g key={control.label}>
            <rect
              x={48 + index * 222}
              y="468"
              width="202"
              height="56"
              rx="8"
              fill="#FFFFFF"
              stroke={LINE}
            />
            <image
              href={`/brand/icons/${control.icon}.svg`}
              x={62 + index * 222}
              y="484"
              width="24"
              height="24"
            />
            <text
              x={96 + index * 222}
              y="495"
              fill={INK}
              fontFamily={FONT}
              fontSize="12"
              fontWeight="600"
            >
              {control.label}
            </text>
          </g>
        ))}

        <line
          x1="738"
          y1="354"
          x2="738"
          y2="386"
          stroke={ACCENT}
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <text
          x="748"
          y="375"
          fill={ACCENT_DARK}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="9"
          letterSpacing="0.8"
        >
          runs and controls
        </text>

        <text x="48" y="562" fill={SLATE} fontFamily={FONT} fontSize="11.5">
          Orchestration schedules and retries the pipeline. Governance applies policy, quality,
        </text>
        <text x="48" y="582" fill={SLATE} fontFamily={FONT} fontSize="11.5">
          access and residency, and cost thresholds before every change.
        </text>
      </svg>
      <figcaption className="border-t border-line px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
        {caption}
      </figcaption>
    </figure>
  )
}
