export function TerminalTicker({ lines }: { lines: string[] }) {
  if (lines.length === 0) return null
  const duration = lines.length * 3

  return (
    <div className="terminal-ticker" aria-hidden="true">
      <div className="terminal-track">
        {lines.map((line, index) => (
          <div
            key={line}
            className="terminal-line"
            style={{
              animationDuration: `${duration}s`,
              animationDelay: `${index * 3}s`,
            }}
          >
            <span className="terminal-prompt">$</span>
            <span>{line}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
