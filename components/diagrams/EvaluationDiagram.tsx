export function EvaluationDiagram() {
  const nodes = [
    { x: 16, title: 'Prompt', sub: 'versioned' },
    { x: 172, title: 'Retrieval', sub: 'context' },
    { x: 328, title: 'Model / LLM', sub: 'candidate' },
    { x: 484, title: 'Eval set', sub: 'business cases' },
    { x: 640, title: 'Release gate', sub: 'evidence' },
  ]

  return (
    <svg
      viewBox="0 0 800 210"
      className="h-auto w-full"
      role="img"
      aria-label="LLM evaluation flow: prompt and retrieval feed a model, which is checked against a business evaluation set before a release gate."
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
          <text
            x={node.x + 16}
            y={90}
            fill="#061225"
            fontSize="13"
            fontWeight="600"
          >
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
              x1={node.x + 150}
              y1={104}
              x2={node.x + 168}
              y2={104}
              stroke="#155EEF"
              strokeWidth="1"
              markerEnd="url(#eval-arrow)"
            />
          ) : null}
        </g>
      ))}
    </svg>
  )
}
