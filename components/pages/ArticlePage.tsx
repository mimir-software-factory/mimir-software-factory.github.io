import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { formatDate } from '@/lib/format'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Section } from '@/components/ui/Section'
import { CtaBand } from '@/components/ui/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { articleSchema } from '@/lib/schema'

export function ArticlePage({
  locale,
  slug,
  routeKey,
}: {
  locale: Locale
  slug: string
  routeKey: 'articlePilots' | 'articleLakehouse' | 'articleContracts'
}) {
  const content = getContent(locale)
  const article = content.insights.articles.find((item) => item.slug === slug)
  if (!article) notFound()

  return (
    <>
      <JsonLd data={articleSchema(article, locale, routeKey)} />

      <section className="bg-bone">
        <div className="container-page pt-10 pb-10 sm:pt-14">
          <Breadcrumbs
            items={[
              { label: content.nav.home, href: routes.home[locale] },
              { label: content.nav.insights, href: routes.insights[locale] },
              { label: article.title },
            ]}
          />
          <div className="mt-10 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
              <span className="rounded-full border border-line px-2.5 py-1 text-accent-dark">
                {article.category}
              </span>
              <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>
            <h1 className="mt-6 text-4xl text-ink sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate">
              {article.intro}
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
              {content.about.founderName} · {content.about.founderRole}
            </p>
          </div>
        </div>
      </section>

      <Section tone="paper">
        <article className="mx-auto max-w-3xl prose-editorial">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <div className="mt-12 border-l-2 border-accent bg-bone p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-dark">
              {content.common.takeaway}
            </p>
            <p className="mt-3 font-display text-xl leading-snug text-ink">
              {article.takeaway}
            </p>
          </div>
        </article>

        <div className="mx-auto mt-10 max-w-3xl">
          <Link
            href={routes.insights[locale]}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {content.common.backToInsights}
          </Link>
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={content.home.cta.title}
        body={content.home.cta.body}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
