import { Check } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FaqList } from '@/components/ui/FaqList'
import { CtaBand } from '@/components/ui/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { ServiceDiagram } from '@/components/diagrams/ServiceDiagram'

type ServiceKey = 'audit' | 'dataPlatforms' | 'aiMl' | 'agenticAi'

const routeKeys = {
  audit: 'audit',
  dataPlatforms: 'dataPlatforms',
  aiMl: 'aiMl',
  agenticAi: 'agenticAi',
} as const

const accents = {
  audit: '03',
  dataPlatforms: '04',
  aiMl: '05',
  agenticAi: '06',
} as const

export function ServiceDetailPage({
  locale,
  serviceKey,
}: {
  locale: Locale
  serviceKey: ServiceKey
}) {
  const content = getContent(locale)
  const service = content.services[serviceKey]
  const routeKey = routeKeys[serviceKey]

  return (
    <>
      <JsonLd
        data={serviceSchema({
          locale,
          routeKey,
          name: service.eyebrow,
          description: service.intro,
        })}
      />
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        intro={service.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.services, href: routes.services[locale] },
          { label: service.eyebrow },
        ]}
        accent={accents[serviceKey]}
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track={`${serviceKey}_hero_primary`}
        >
          {content.common.startConversation}
        </ButtonLink>
        <ButtonLink
          href={routes.services[locale]}
          variant="secondary"
          arrow="right"
          track={`${serviceKey}_hero_all`}
        >
          {content.nav.services}
        </ButtonLink>
      </PageHero>

      <ServiceDiagram serviceKey={serviceKey} locale={locale} />

      {serviceKey === 'dataPlatforms' && content.product ? (
        <div className="border-b border-line bg-paper">
          <div className="container-page flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate">
              <span className="font-semibold text-ink">{content.product.crossLink}</span>
            </p>
            <ButtonLink
              href={routes.product[locale]}
              variant="link"
              arrow="right"
              track="service_product"
            >
              {content.nav.product}
            </ButtonLink>
          </div>
        </div>
      ) : null}

      <Section tone="bone">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl text-ink sm:text-4xl">{service.forWhoTitle}</h2>
            <ul className="mt-7 space-y-4 border-t border-line pt-6">
              {service.forWho.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-slate">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-deep" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl text-ink sm:text-4xl">{service.problemTitle}</h2>
            <p className="mt-7 border-t border-line pt-6 text-base leading-relaxed text-slate sm:text-lg">
              {service.problem}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title={service.deliverablesTitle} />
        <div className="mt-12 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((item, index) => (
            <div key={item.title} className="bg-paper p-6">
              <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={service.processTitle} />
          <div className="border-t border-line">
            {service.process.map((step) => (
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

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <SectionHeading title={service.outcomesTitle} tone="dark" />
          <ul className="grid gap-4 sm:grid-cols-2">
            {service.outcomes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border border-bone/15 bg-bone/[0.03] p-4 text-sm leading-relaxed text-bone/75"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={service.faqTitle} />
          <FaqList items={service.faqs} />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={service.ctaTitle}
        body={service.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
