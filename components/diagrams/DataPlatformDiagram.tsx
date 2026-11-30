import type { Locale } from '@/lib/i18n/types'

const labels: Record<Locale, { title: string; sub: string }[]> = {
  en: [
    { title: 'Sources', sub: 'batch · CDC' },
    { title: 'S3 + Iceberg', sub: 'raw + curated' },
    { title: 'dbt models', sub: 'tests · docs' },
    { title: 'Athena / Redshift', sub: 'serving' },
    { title: 'BI + AI', sub: 'decisions' },
  ],
  pt: [
    { title: 'Fontes', sub: 'batch · CDC' },
    { title: 'S3 + Iceberg', sub: 'bruto · curado' },
    { title: 'modelos dbt', sub: 'testes · docs' },
    { title: 'Athena / Redshift', sub: 'serviço' },
    { title: 'BI + IA', sub: 'decisões' },
  ],
  es: [
    { title: 'Fuentes', sub: 'batch · CDC' },
    { title: 'S3 + Iceberg', sub: 'crudo · curado' },
    { title: 'modelos dbt', sub: 'pruebas · docs' },
    { title: 'Athena / Redshift', sub: 'servicio' },
    { title: 'BI + IA', sub: 'decisiones' },
  ],
}

const descriptions: Record<Locale, string> = {
  en: 'Reference data platform flow: sources to S3 and Iceberg, dbt models, Athena or Redshift, then BI and AI.',
  pt: 'Fluxo de referência de plataforma de dados: fontes para S3 e Iceberg, modelos dbt, Athena ou Redshift, depois BI e IA.',
  es: 'Flujo de referencia de plataforma de datos: fuentes a S3 e Iceberg, modelos dbt, Athena o Redshift, luego BI e IA.',
}

export function DataPlatformDiagram({ locale = 'en' }: { locale?: Locale }) {
  const nodes = labels[locale].map((node, index) => ({
    ...node,
    x: 16 + index * 156,
  }))

  return (
    <svg
      viewBox="0 0 800 210"
      className="h-auto w-full"
      role="img"
      aria-label={descriptions[locale]}
    >
      <defs>
        <marker id="platform-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill="#155EEF" />
        </marker>
      </defs>
      {nodes.map((node, index) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y={58}
            width="144"
            height="92"
            rx="7"
            fill={index === 2 ? '#EAF2FF' : '#FFFFFF'}
            stroke={index === 2 ? '#155EEF' : '#D7E0EA'}
          />
          <text x={node.x + 16} y={90} fill="#061225" fontSize="13" fontWeight="600">
            {node.title}
          </text>
          <text
            x={node.x + 16}
            y={116}
            fill="#4F5F73"
            fontFamily="monospace"
            fontSize="9"
            letterSpacing="0.6"
          >
            {node.sub}
          </text>
          {index < nodes.length - 1 ? (
            <line
              x1={node.x + 144}
              y1={104}
              x2={node.x + 156}
              y2={104}
              stroke="#155EEF"
              strokeWidth="1.5"
              markerEnd="url(#platform-arrow)"
            />
          ) : null}
        </g>
      ))}
    </svg>
  )
}
