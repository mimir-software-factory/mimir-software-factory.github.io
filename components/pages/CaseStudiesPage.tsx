import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { caseStudyRouteKeyForSlug } from '@/lib/case-study'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CtaBand } from '@/components/ui/CtaBand'

export function CaseStudiesPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const hub = content.caseStudies

  return (
    <>
      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        intro={hub.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.caseStudies },
        ]}
        accent="09"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="case_studies_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
      </PageHero>

      <Section tone="bone">
        <div className="grid gap-5 md:grid-cols-2">
          {hub.items.map((item) => {
            const routeKey = caseStudyRouteKeyForSlug(locale, item.slug)
            if (!routeKey) return null
            return (
              <ArticleCard
                key={item.slug}
                article={item}
                locale={locale}
                href={routes[routeKey][locale]}
                readMore={hub.readCaseStudy}
              />
            )
          })}
        </div>
        <p className="mt-8 max-w-2xl font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-slate">
          {hub.note}
        </p>
      </Section>

      <CtaBand
        locale={locale}
        title={hub.ctaTitle}
        body={hub.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
