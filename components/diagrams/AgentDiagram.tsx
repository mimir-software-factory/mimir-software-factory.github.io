import type { Locale } from '@/lib/i18n/types'

const labels: Record<Locale, { title: string; sub: string }[]> = {
  en: [
    { title: 'Workflow', sub: 'scoped task' },
    { title: 'Orchestrator', sub: 'plan · retry' },
    { title: 'Tools + data', sub: 'permissions' },
    { title: 'Guardrails', sub: 'escalation' },
    { title: 'Eval + release', sub: 'evidence' },
  ],
  pt: [
    { title: 'Fluxo', sub: 'tarefa delimitada' },
    { title: 'Orquestrador', sub: 'plano · nova tentativa' },
    { title: 'Ferramentas + dados', sub: 'permissões' },
    { title: 'Guardrails', sub: 'escalonamento' },
    { title: 'Avaliação + release', sub: 'evidência' },
  ],
  es: [
    { title: 'Flujo', sub: 'tarea acotada' },
    { title: 'Orquestador', sub: 'plan · reintento' },
    { title: 'Herramientas + datos', sub: 'permisos' },
    { title: 'Guardrails', sub: 'escalamiento' },
    { title: 'Evaluación + release', sub: 'evidencia' },
  ],
}

const descriptions: Record<Locale, string> = {
  en: 'Agent architecture: a scoped workflow is handled by an orchestrator that calls permitted tools and data, passes guardrails and reaches an evaluation gate before release.',
  pt: 'Arquitetura de agente: um fluxo delimitado é conduzido por um orquestrador que chama ferramentas e dados permitidos, passa por guardrails e chega a um gate de avaliação antes do release.',
  es: 'Arquitectura de agente: un flujo acotado es conducido por un orquestador que llama herramientas y datos permitidos, pasa guardrails y llega a un gate de evaluación antes del release.',
}

export function AgentDiagram({ locale = 'en' }: { locale?: Locale }) {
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
        <marker id="agent-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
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
            stroke={index === 3 ? '#155EEF' : '#D7E0EA'}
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
              markerEnd="url(#agent-arrow)"
            />
          ) : null}
        </g>
      ))}
    </svg>
  )
}
