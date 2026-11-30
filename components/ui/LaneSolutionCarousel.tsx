import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import type { ProductContent, ProductLane } from '@/lib/i18n/types'

function LaneStack({ lane }: { lane: ProductLane }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
      {lane.stack.map((item, index) => (
        <div
          key={item.label}
          className="flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2"
        >
          <span className="font-mono text-[9px] text-slate">
            {String(index + 1).padStart(2, '0')}
          </span>
          <Image
            src={`/brand/icons/${item.icon}.svg`}
            alt=""
            aria-hidden="true"
            width={22}
            height={22}
            className="h-5 w-5 shrink-0 object-contain"
          />
          <span className="text-[11px] font-medium leading-tight text-ink">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export function LaneSolutionCarousel({ product }: { product: ProductContent }) {
  const total = product.lanes.length

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Lane slides" className="flex flex-wrap gap-2">
          {product.lanes.map((lane, index) => (
            <a
              key={lane.id}
              href={`#lane-${lane.id}`}
              className="lane-tab inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-slate transition-colors hover:border-accent hover:text-accent-dark"
            >
              <span className="text-accent-dark">{String(index + 1).padStart(2, '0')}</span>
              {lane.short}
            </a>
          ))}
        </nav>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate">
          Swipe or use the tabs
        </span>
      </div>

      <div
        className="lane-carousel mt-6"
        role="region"
        aria-roledescription="carousel"
        aria-label={product.lanesTitle}
        tabIndex={0}
      >
        {product.lanes.map((lane, index) => (
          <article
            key={lane.id}
            id={`lane-${lane.id}`}
            className="lane-slide card p-6 sm:p-8"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${total}: ${lane.name}`}
          >
            <header className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-dark">
                    {lane.id}
                  </span>
                  {lane.badge ? (
                    <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate">
                      {lane.badge}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-2xl text-ink sm:text-3xl">{lane.name}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">{lane.tagline}</p>
              </div>
              <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-slate">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </header>

            <div className="mt-6">
              <p className="eyebrow text-accent-dark">Data foundation</p>
              <LaneStack lane={lane} />
              <p className="mt-3 text-xs leading-relaxed text-slate">{lane.detail}</p>
            </div>

            <div className="mt-7">
              <p className="eyebrow text-accent-dark">Complete solution</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {product.solutionLayers.map((layer) => (
                  <div key={layer.title} className="rounded-lg border border-line bg-bone/60 p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <Image
                          src={`/brand/icons/${layer.icon}.svg`}
                          alt=""
                          aria-hidden="true"
                          width={20}
                          height={20}
                          className="h-4 w-4 object-contain"
                        />
                      </span>
                      <h4 className="text-base font-semibold text-ink">{layer.title}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate">{layer.body}</p>
                    <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-[11px] leading-snug text-slate sm:grid-cols-2">
                      {layer.includes.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-deep" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                {product.operationsLabel}
              </span>
              <ArrowRight className="h-3 w-3 text-accent" aria-hidden="true" />
              {product.operations.map((operation) => (
                <span
                  key={operation}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-slate"
                >
                  {operation}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate">{product.solutionNote}</p>
    </div>
  )
}
