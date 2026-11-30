import { ArrowDownToLine, Check } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { CtaBand } from '@/components/ui/CtaBand'

export function ResourcesPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const resources = content.resources

  return (
    <>
      <PageHero
        eyebrow={resources.eyebrow}
        title={resources.title}
        intro={resources.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.resources },
        ]}
        accent="09"
      />

      <Section tone="bone">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.items.map((item, index) => (
            <article key={item.slug} className="card flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate">
                  {item.format}
                </span>
              </div>
              <h2 className="mt-5 text-2xl text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{item.description}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-slate">
                {item.includes.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a
                  href={`/resources/${locale}/${item.slug}.xlsx`}
                  download
                  className="btn btn-ink w-full"
                  data-track="resource_download"
                  data-track-value={item.slug}
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  {content.common.download}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">{resources.note}</p>
      </Section>

      <CtaBand
        locale={locale}
        title={resources.ctaTitle}
        body={resources.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
