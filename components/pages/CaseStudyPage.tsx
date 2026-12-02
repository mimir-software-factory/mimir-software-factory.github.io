import { Fragment } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, ShieldCheck } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import type { CaseStudyRouteKey } from '@/lib/case-study'
import { formatDate } from '@/lib/format'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CtaBand } from '@/components/ui/CtaBand'
import { FigureDiagram } from '@/components/ui/FigureDiagram'
import { JsonLd } from '@/components/seo/JsonLd'
import { caseStudySchema } from '@/lib/schema'

export function CaseStudyPage({
  locale,
  slug,
  routeKey,
}: {
  locale: Locale
  slug: string
  routeKey: CaseStudyRouteKey
}) {
  const content = getContent(locale)
  const hub = content.caseStudies
  const study = hub.items.find((item) => item.slug === slug)
  if (!study) notFound()

  const facts = [
    { label: hub.factLabels.client, value: study.clientLine },
    { label: hub.factLabels.industry, value: study.industry },
    { label: hub.factLabels.region, value: study.region },
    { label: hub.factLabels.scope, value: study.scope },
    { label: hub.factLabels.platform, value: study.platform },
  ]

  return (
    <>
      <JsonLd data={caseStudySchema(study, locale, routeKey)} />

      <section className="bg-bone">
        <div className="container-page pt-10 pb-10 sm:pt-14">
          <Breadcrumbs
            items={[
              { label: content.nav.home, href: routes.home[locale] },
              { label: content.nav.caseStudies, href: routes.caseStudies[locale] },
              { label: study.title },
            ]}
          />
          <div className="mt-10 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
              <span className="rounded-full border border-line px-2.5 py-1 text-accent-dark">
                {study.category}
              </span>
              <time dateTime={study.date}>{formatDate(study.date, locale)}</time>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {study.readingTime}
              </span>
            </div>
            <h1 className="mt-6 text-4xl text-ink sm:text-5xl lg:text-6xl">
              {study.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate">
              {study.intro}
            </p>
          </div>

          <div
            className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5"
           
          >
            {facts.map((fact) => (
              <div key={fact.label} className="bg-bone p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate">
                  {fact.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-ink">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section tone="paper">
        <article className="mx-auto max-w-3xl prose-editorial">
          {study.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section>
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

              {index === 1 ? (
                <figure className="my-10">
                  <SectionHeading
                    eyebrow={content.nav.caseStudies}
                    title={study.architectureTitle}
                    intro={study.architectureIntro}
                  />
                  <div className="mt-8">
                    <FigureDiagram
                      slug="case-study-architecture"
                      caption={study.architectureCaption}
                    />
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={content.nav.caseStudies}>
                    {study.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-bone px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </figure>
              ) : null}
            </Fragment>
          ))}

          <div className="mt-12 border-l-2 border-accent bg-bone p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-dark">
              {content.common.takeaway}
            </p>
            <p className="mt-3 font-display text-xl leading-snug text-ink">
              {study.takeaway}
            </p>
          </div>

          <div className="mt-8 flex items-start gap-3 border border-line bg-paper p-6 text-sm leading-relaxed text-slate">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
            <p>{study.confidentiality}</p>
          </div>
        </article>

        <div className="mx-auto mt-10 max-w-3xl">
          <Link
            href={routes.caseStudies[locale]}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {hub.backLabel}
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
