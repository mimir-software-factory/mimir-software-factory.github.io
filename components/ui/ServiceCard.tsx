import { Bot, BrainCircuit, Check, Database, SearchCheck } from 'lucide-react'
import type { Locale, ServiceCardContent } from '@/lib/i18n/types'
import { routes } from '@/lib/i18n/routes'
import { ButtonLink } from './ButtonLink'

const icons = {
  audit: SearchCheck,
  dataPlatforms: Database,
  aiMl: BrainCircuit,
  agenticAi: Bot,
} as const

const hrefs = {
  audit: 'audit',
  dataPlatforms: 'dataPlatforms',
  aiMl: 'aiMl',
  agenticAi: 'agenticAi',
} as const

export function ServiceCard({
  item,
  locale,
  learnMore,
}: {
  item: ServiceCardContent
  locale: Locale
  learnMore: string
}) {
  const Icon = icons[item.key]
  const href = routes[hrefs[item.key]][locale]

  return (
    <article className="card group flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent-dark">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="font-mono text-xs tracking-[0.18em] text-slate">
          {item.number}
        </span>
      </div>

      <h3 className="mt-7 text-2xl text-ink">{item.title}</h3>
      <p className="mt-2 font-medium text-accent-dark">{item.outcome}</p>
      <p className="mt-4 text-sm leading-relaxed text-slate">{item.description}</p>

      <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-slate">
        {item.deliverables.map((deliverable) => (
          <li key={deliverable} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep" aria-hidden="true" />
            <span>{deliverable}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <ButtonLink
          href={href}
          variant="link"
          arrow="right"
          track={`service_${item.key}`}
        >
          {`${learnMore}: ${item.title}`}
        </ButtonLink>
      </div>
    </article>
  )
}
