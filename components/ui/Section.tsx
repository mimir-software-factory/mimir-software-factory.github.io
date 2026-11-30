import type { ReactNode } from 'react'

type Tone = 'bone' | 'paper' | 'ink' | 'deep' | 'mist'

const tones: Record<Tone, string> = {
  bone: 'bg-bone text-ink',
  paper: 'bg-paper text-ink',
  ink: 'bg-ink text-bone',
  deep: 'bg-deep text-bone',
  mist: 'bg-mist text-ink',
}

export function Section({
  children,
  tone = 'bone',
  className = '',
  id,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="container-page section-pad reveal">{children}</div>
    </section>
  )
}
