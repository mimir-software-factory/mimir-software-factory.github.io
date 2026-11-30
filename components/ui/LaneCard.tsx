import type { ProductLane } from '@/lib/i18n/types'

export function LaneCard({ lane }: { lane: ProductLane }) {
  return (
    <article className="card flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-dark">
          {lane.id}
        </span>
        {lane.badge ? (
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate">
            {lane.badge}
          </span>
        ) : null}
      </div>
      <h3 className="mt-5 text-2xl text-ink">{lane.name}</h3>
      <p className="mt-2 font-medium text-accent-dark">{lane.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate">{lane.detail}</p>
    </article>
  )
}
