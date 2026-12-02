import { Plus } from 'lucide-react'
import type { Faq } from '@/lib/i18n/types'

export function FaqList({
  items,
  tone = 'light',
}: {
  items: Faq[]
  tone?: 'light' | 'dark'
}) {
  return (
    <div
      data-reveal-group
      className={`divide-y ${
        tone === 'dark'
          ? 'divide-bone/15 border-y border-bone/15'
          : 'divide-line border-y border-line'
      }`}
    >
      {items.map((item) => (
        <details key={item.question} className="faq-item group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
            <span
              className={`text-base font-medium sm:text-lg ${
                tone === 'dark' ? 'text-bone' : 'text-ink'
              }`}
            >
              {item.question}
            </span>
            <Plus
              className={`faq-icon mt-1 h-5 w-5 shrink-0 text-accent-dark transition-transform duration-200`}
              aria-hidden="true"
            />
          </summary>
          <p
            className={`mt-4 max-w-3xl text-sm leading-relaxed sm:text-base ${
              tone === 'dark' ? 'text-bone/70' : 'text-slate'
            }`}
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
