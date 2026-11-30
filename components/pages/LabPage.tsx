import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CtaBand } from '@/components/ui/CtaBand'
import { DataPlatformDiagram } from '@/components/diagrams/DataPlatformDiagram'
import { EvaluationDiagram } from '@/components/diagrams/EvaluationDiagram'

export function LabPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const lab = content.lab

  return (
    <>
      <PageHero
        eyebrow={lab.eyebrow}
        title={lab.title}
        intro={lab.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.lab },
        ]}
        accent="07"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="lab_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
        <ButtonLink
          href={routes.audit[locale]}
          variant="secondary"
          arrow="right"
          track="lab_hero_audit"
        >
          {content.common.exploreAudit}
        </ButtonLink>
      </PageHero>

      <Section tone="bone">
        <SectionHeading title={lab.architecturesTitle} />
        <div className="mt-12 space-y-8">
          {lab.architectures.map((item, index) => (
            <article
              key={item.title}
              className="overflow-hidden border border-line bg-paper"
            >
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent-dark">
                    {item.tag}
                  </span>
                  <h2 className="mt-4 text-2xl text-ink sm:text-3xl">{item.title}</h2>
                  <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                        {lab.problemLabel}
                      </dt>
                      <dd className="mt-1 text-slate">{item.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                        {lab.approachLabel}
                      </dt>
                      <dd className="mt-1 text-slate">{item.approach}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                        {lab.resultLabel}
                      </dt>
                      <dd className="mt-1 text-slate">{item.result}</dd>
                    </div>
                  </dl>
                </div>
                <div className="flex items-center rounded-lg border border-line bg-bone p-4 sm:p-6">
                  {index === 0 ? (
                    <DataPlatformDiagram locale={locale} />
                  ) : (
                    <EvaluationDiagram locale={locale} />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-slate">
          {lab.note}
        </p>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading title={lab.sampleTitle} intro={lab.sampleBody} />
          </div>
          <ol className="border-t border-line">
            {lab.sampleItems.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-line py-5 text-base text-slate"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={lab.ctaTitle}
        body={lab.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
