export function SystemFlow({
  labels,
  caption,
}: {
  labels: string[]
  caption: string
}) {
  const startY = 28
  const nodeHeight = 58
  const gap = 24
  const nodeWidth = 360
  const x = 80
  const centerX = x + nodeWidth / 2

  return (
    <figure className="w-full">
      <div className="rounded-2xl border border-bone/12 bg-ink-2/70 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.25)] sm:p-6">
        <svg
          viewBox="0 0 520 530"
          className="h-auto w-full"
          role="img"
          aria-label={labels.join(' → ')}
        >
          <defs>
            <marker
              id="flow-arrow"
              markerWidth="7"
              markerHeight="7"
              refX="3.5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0 L7,3.5 L0,7 z" fill="#4C8DFF" />
            </marker>
          </defs>

          <line
            x1={centerX}
            y1={startY + nodeHeight}
            x2={centerX}
            y2={startY + labels.length * (nodeHeight + gap) - gap - 6}
            stroke="#4C8DFF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {[0, 1, 2].map((index) => (
            <circle
              key={`packet-${index}`}
              className={`flow-packet flow-packet-${index + 1}`}
              cx={centerX}
              cy={startY + 10}
              r="2.6"
              fill="#A9C9FF"
            />
          ))}

          {labels.map((label, index) => {
            const y = startY + index * (nodeHeight + gap)
            const active = index === 2 || index === 4
            return (
              <g key={label}>
                <rect
                  x={x}
                  y={y}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="8"
                  fill={active ? '#0E2A55' : '#0B1C34'}
                  stroke={active ? '#4C8DFF' : 'rgba(245,248,252,0.16)'}
                  strokeWidth={active ? '1.2' : '1'}
                />
                <text
                  x={x + 22}
                  y={y + 35}
                  fill={active ? '#A9C9FF' : 'rgba(245,248,252,0.65)'}
                  fontFamily="monospace"
                  fontSize="10"
                  letterSpacing="2"
                >
                  {String(index + 1).padStart(2, '0')}
                </text>
                <text
                  x={x + 58}
                  y={y + 35}
                  fill={active ? '#F5F8FC' : 'rgba(245,248,252,0.82)'}
                  fontSize="15"
                  fontWeight="500"
                >
                  {label}
                </text>
                <circle
                  className="flow-dot"
                  cx={x + nodeWidth - 24}
                  cy={y + nodeHeight / 2}
                  r="3"
                  fill={active ? '#4C8DFF' : 'rgba(245,248,252,0.25)'}
                />
                {index < labels.length - 1 ? (
                  <line
                    x1={centerX}
                    y1={y + nodeHeight + 5}
                    x2={centerX}
                    y2={y + nodeHeight + gap - 6}
                    stroke="#4C8DFF"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                    markerEnd="url(#flow-arrow)"
                  />
                ) : null}
              </g>
            )
          })}
        </svg>
        <figcaption className="mt-3 border-t border-bone/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
          {caption}
        </figcaption>
      </div>
    </figure>
  )
}
