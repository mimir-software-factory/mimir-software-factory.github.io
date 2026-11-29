import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumbs({
  items,
  tone = 'light',
}: {
  items: Crumb[]
  tone?: 'light' | 'dark'
}) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
          tone === 'dark' ? 'text-bone/65' : 'text-slate'
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    tone === 'dark' ? 'hover:text-bone' : 'hover:text-accent-dark'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast ? (
                <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              ) : null}
            </span>
          )
        })}
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  )
}
