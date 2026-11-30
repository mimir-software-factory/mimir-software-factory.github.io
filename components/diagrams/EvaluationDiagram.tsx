import type { Locale } from '@/lib/i18n/types'

const labels: Record<Locale, { title: string; sub: string }[]> = {
  en: [
    { title: 'Prompt', sub: 'versioned' },
    { title: 'Retrieval', sub: 'context' },
    { title: 'Model / LLM', sub: 'candidate' },
    { title: 'Eval set', sub: 'business cases' },
    { title: 'Release gate', sub: 'evidence' },
  ],
  pt: [
    { title: 'Prompt', sub: 'versionado' },
    { title: 'Recuperação', sub: 'contexto' },
    { title: 'Modelo / LLM', sub: 'candidato' },
    { title: 'Conjunto de avaliação', sub: 'casos de negócio' },
    { title: 'Gate de release', sub: 'evidência' },
  ],
  es: [
    { title: 'Prompt', sub: 'versionado' },
    { title: 'Recuperación', sub: 'contexto' },
    { title: 'Modelo / LLM', sub: 'candidato' },
    { title: 'Conjunto de evaluación', sub: 'casos de negocio' },
    { title: 'Gate de release', sub: 'evidencia' },
  ],
}

const descriptions: Record<Locale, string> = {
  en: 'LLM evaluation flow: prompt and retrieval feed a model, which is checked against a business evaluation set before a release gate.',
  pt: 'Fluxo de avaliação de LLM: prompt e recuperação alimentam um modelo, que é verificado contra um conjunto de avaliação do negócio antes de um gate de release.',
  es: 'Flujo de evaluación de LLM: prompt y recuperación alimentan un modelo, que se verifica contra un conjunto de evaluación del negocio antes de un gate de release.',
}

export function EvaluationDiagram({ locale = 'en' }: { locale?: Locale }) {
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
        <marker id="eval-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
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
            fill={index === 3 ? '#EAF2FF' : '#FFFFFF'}
            stroke={index === 3 ? '#0A2A66' : '#D7E0EA'}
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
              markerEnd="url(#eval-arrow)"
            />
          ) : null}
        </g>
      ))}
    </svg>
  )
}
