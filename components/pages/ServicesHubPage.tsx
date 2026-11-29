import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FaqList } from '@/components/ui/FaqList'
import { CtaBand } from '@/components/ui/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqSchema } from '@/lib/schema'

export function ServicesHubPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const hub = content.services.hub

  return (
    <>
      <JsonLd data={faqSchema(hub.faqs)} />
      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        intro={hub.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.services },
        ]}
        accent="02"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="services_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
        <ButtonLink
          href={routes.audit[locale]}
          variant="secondary"
          arrow="right"
          track="services_hero_audit"
        >
          {content.common.exploreAudit}
        </ButtonLink>
      </PageHero>

      <Section tone="bone">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {hub.items.map((item) => (
            <ServiceCard
              key={item.key}
              item={item}
              locale={locale}
              learnMore={content.common.learnMore}
            />
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={hub.eyebrow}
              title={hub.processTitle}
              intro={hub.processIntro}
            />
          </div>
          <div className="border-t border-line">
            {hub.process.map((step) => (
              <div
                key={step.number}
                className="grid gap-4 border-b border-line py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={hub.faqTitle} />
          <FaqList items={hub.faqs} />
        </div>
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
