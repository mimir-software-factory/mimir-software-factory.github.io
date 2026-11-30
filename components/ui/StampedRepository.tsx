import Image from 'next/image'
import { Check } from 'lucide-react'
import type { ProductContent } from '@/lib/i18n/types'

export function StampedRepository({ product }: { product: ProductContent }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            customer/repository
          </span>
          <span className="rounded-full border border-accent/30 bg-accent/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-accent-dark">
            stamped release
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {product.repoLayers.map((layer, index) => (
            <div key={layer.title} className="relative rounded-xl border border-line bg-bone/60 p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Image
                    src={`/brand/icons/${layer.icon}.svg`}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="h-4 w-4 object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-accent-dark">
                      {layer.number}
                    </span>
                    <h4 className="text-base font-semibold text-ink">{layer.title}</h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate">{layer.body}</p>
                  <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-[11px] leading-snug text-slate sm:grid-cols-2">
                    {layer.includes.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-deep" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {index < product.repoLayers.length - 1 ? (
                <span
                  className="absolute -bottom-3 left-1/2 h-3 w-px bg-accent/40"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow text-accent-dark">{product.repoPipelineLabel}</p>
        <ol className="mt-4 border-t border-line">
          {product.repoPipeline.map((step) => (
            <li
              key={step.number}
              className="grid gap-3 border-b border-line py-4 sm:grid-cols-[2.5rem_1fr] sm:gap-4"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                {step.number}
              </span>
              <div>
                <h4 className="text-lg font-semibold text-ink">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-slate">
          {product.repoNote}
        </p>
      </div>
    </div>
  )
}
