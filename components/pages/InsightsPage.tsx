import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { articleRouteKeyForSlug } from '@/lib/article'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CtaBand } from '@/components/ui/CtaBand'

export function InsightsPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const insights = content.insights

  return (
    <>
      <PageHero
        eyebrow={insights.eyebrow}
        title={insights.title}
        intro={insights.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.insights },
        ]}
        accent="08"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="insights_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
      </PageHero>

      <Section tone="bone">
        <div className="grid gap-5 md:grid-cols-2">
          {insights.articles.map((article) => {
            const routeKey = articleRouteKeyForSlug(locale, article.slug)
            if (!routeKey) return null
            return (
              <ArticleCard
                key={article.slug}
                article={article}
                locale={locale}
                href={routes[routeKey][locale]}
                readMore={content.common.readMore}
              />
            )
          })}
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={insights.ctaTitle}
        body={insights.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
