import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { articleRouteKeyForSlug } from '@/lib/article'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { FaqList } from '@/components/ui/FaqList'
import { CtaBand } from '@/components/ui/CtaBand'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { FounderAvatar } from '@/components/ui/FounderAvatar'
import { SystemFlow } from '@/components/diagrams/SystemFlow'
import { AdvisorChat } from '@/components/survey/AdvisorChat'
import { ScrollMotion } from '@/components/motion/ScrollMotion'
import { HeaderState } from '@/components/layout/HeaderState'
import { TerminalTicker } from '@/components/ui/TerminalTicker'
import { TechMarquee } from '@/components/ui/TechMarquee'
import { JsonLd } from '@/components/seo/JsonLd'
import { websiteSchema } from '@/lib/schema'

export function HomePage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const home = content.home

  return (
    <>
      <HeaderState />
      <ScrollMotion />
      <JsonLd data={websiteSchema(locale)} />

      <section
        id="home"
        className="relative overflow-hidden bg-ink text-bone"
      >
        <div className="pointer-events-none absolute inset-0 grid-fade" aria-hidden="true" />
        <div className="container-page relative pt-16 pb-12 sm:pt-20 lg:pt-24 lg:pb-16">
          <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="animate-rise">
              <p className="eyebrow text-accent-light">{home.hero.eyebrow}</p>
              <h1 className="mt-6 max-w-3xl text-5xl text-bone sm:text-6xl lg:text-[4.6rem]">
                {home.hero.title}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-bone/70 sm:text-lg">
                {home.hero.intro}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink
                  href={routes.contact[locale]}
                  variant="primary"
                  arrow="up-right"
                  track="hero_primary"
                  className="cta-breathe"
                >
                  {content.common.startConversation}
                </ButtonLink>
                <ButtonLink
                  href={routes.audit[locale]}
                  variant="secondary"
                  arrow="right"
                  track="hero_secondary"
                  className="text-bone"
                >
                  {content.common.exploreAudit}
                </ButtonLink>
              </div>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
                {home.hero.note}
              </p>
              <div className="mt-5 max-w-sm">
                <TerminalTicker lines={home.hero.ticker} />
              </div>
            </div>

            <div className="animate-rise animate-rise-delay-2">
              <SystemFlow labels={home.diagram.nodes} caption={home.diagram.caption} />
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-bone/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.proof.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-bone/65">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-paper">
        <div className="container-page py-5">
          <TechMarquee label={home.hero.stackLabel} />
        </div>
      </div>

      <Section tone="paper" id="advisor">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={home.survey.eyebrow}
              title={home.survey.title}
              intro={home.survey.intro}
            />
            <ul className="mt-8 space-y-3">
              {home.survey.notes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-sm leading-relaxed text-slate">{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <AdvisorChat
            locale={locale}
            survey={home.survey}
            links={{
              audit: routes.audit[locale],
              dataPlatforms: routes.dataPlatforms[locale],
              aiMl: routes.aiMl[locale],
              agenticAi: routes.agenticAi[locale],
              product: routes.product[locale],
            }}
            contactHref={routes.contact[locale]}
            servicesHref={routes.services[locale]}
            privacyHref={routes.privacy[locale]}
          />
        </div>
      </Section>

      <Section tone="bone">
        <SectionHeading
          eyebrow={home.gap.eyebrow}
          title={home.gap.title}
          intro={home.gap.intro}
        />
        <div className="mt-14 grid gap-px border-y border-line bg-line md:grid-cols-3" data-reveal-group>
          {home.gap.items.map((item) => (
            <div key={item.number} className="bg-bone p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {item.number}
                </span>
                <span className="h-px w-8 bg-accent/40" />
              </div>
              <h3 className="mt-6 text-xl text-ink sm:text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="relative overflow-hidden border border-line bg-bone">
          <div className="absolute inset-x-0 top-0 h-1 bg-accent" />
          <div
            className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:p-14"
            data-reveal-group
          >
            <div>
              <p className="eyebrow text-accent-dark">{home.audit.eyebrow}</p>
              <h2 className="mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
                {home.audit.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                {home.audit.intro}
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-dark">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {home.audit.duration}
              </div>
              <div className="mt-8">
                <ButtonLink
                  href={routes.audit[locale]}
                  variant="ink"
                  arrow="right"
                  track="home_audit_cta"
                >
                  {home.audit.cta}
                </ButtonLink>
              </div>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-slate">
                {home.audit.note}
              </p>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                {home.audit.deliverablesTitle}
              </h3>
              <ul className="mt-5 space-y-4">
                {home.audit.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-deep/10 text-deep">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <span id="solutions" className="block h-0" aria-hidden="true" />
      <Section tone="bone" id="services">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={home.services.eyebrow}
            title={home.services.title}
            intro={home.services.intro}
          />
          <ButtonLink
            href={routes.services[locale]}
            variant="link"
            arrow="right"
            track="home_services_all"
            className="shrink-0"
          >
            {content.common.seeServices}
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2" data-reveal-group>
          {home.services.items.map((item) => (
            <ServiceCard
              key={item.key}
              item={item}
              locale={locale}
              learnMore={content.common.learnMore}
            />
          ))}
        </div>
      </Section>

      {content.product ? (
        <Section tone="paper">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow text-accent-dark">{content.product.eyebrow}</p>
              <h2 className="mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
                {content.product.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                {content.product.intro}
              </p>
              <div className="mt-8">
                <ButtonLink
                  href={routes.product[locale]}
                  variant="ink"
                  arrow="right"
                  track="home_product"
                >
                  {content.common.learnMore}
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-px border-y border-line bg-line sm:grid-cols-2" data-reveal-group>
              {content.product.pillars.slice(0, 4).map((pillar) => (
                <div key={pillar.title} className="bg-paper p-5">
                  <h3 className="text-lg text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <Section tone="bone">
        <div className="relative overflow-hidden border border-line bg-paper">
          <div className="absolute inset-x-0 top-0 h-1 bg-accent" />
          <div
            className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-14"
            data-reveal-group
          >
            <div>
              <p className="eyebrow text-accent-dark">{home.caseStudy.eyebrow}</p>
              <h2 className="mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
                {home.caseStudy.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                {home.caseStudy.intro}
              </p>
              <div className="mt-8">
                <ButtonLink
                  href={routes.caseStudyLender[locale]}
                  variant="ink"
                  arrow="right"
                  track="home_case_study"
                >
                  {home.caseStudy.cta}
                </ButtonLink>
              </div>
            </div>
            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                {home.caseStudy.stackLabel}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {home.caseStudy.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-bone px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-slate">
                {home.caseStudy.meta}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink" id="about">
        <div
          className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
          data-reveal-group
        >
          <div>
            <p className="eyebrow text-accent-light">{home.founder.eyebrow}</p>
            <h2 className="mt-4 text-3xl text-bone sm:text-4xl lg:text-5xl">
              {home.founder.title}
            </h2>
            <blockquote className="mt-8 border-l-2 border-accent pl-6 font-display text-2xl leading-snug text-bone sm:text-3xl">
              “{home.founder.quote}”
            </blockquote>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-bone/70">
              {home.founder.body}
            </p>
            <div className="mt-8">
              <ButtonLink
                href={routes.about[locale]}
                variant="secondary"
                arrow="right"
                track="home_founder_cta"
                className="text-bone"
              >
                {home.founder.cta}
              </ButtonLink>
            </div>
          </div>

          <div className="relative border border-bone/15 bg-bone/[0.03] p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <FounderAvatar size="sm" />
              <div>
                <p className="font-display text-2xl text-bone">{home.founder.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/65">
                  {home.founder.role}
                </p>
              </div>
            </div>
            <ul className="mt-8 space-y-3 border-t border-bone/12 pt-6 text-sm text-bone/65">
              {home.founder.credentials.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/65">
              {home.founder.languages}
            </p>
            <div className="mt-7 flex items-center justify-between gap-4 border-t border-bone/12 pt-5">
              <Image
                src="/brand/mimir-mark-light.webp"
                alt=""
                aria-hidden="true"
                width={900}
                height={442}
                className="h-7 w-auto opacity-70"
              />
              <Link
                href={routes.about[locale]}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light hover:text-bone"
              >
                {content.common.talkToFounder}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="bone">
        <SectionHeading
          eyebrow={home.approach.eyebrow}
          title={home.approach.title}
          intro={home.approach.intro}
        />
        <div className="mt-12 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {home.approach.steps.map((step) => (
            <div key={step.number} className="bg-bone p-6">
              <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="deep">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow={home.lab.eyebrow}
            title={home.lab.title}
            intro={home.lab.intro}
            tone="dark"
          />
          <div className="grid gap-4 sm:grid-cols-2" data-reveal-group>
            {home.lab.items.map((item) => (
              <div
                key={item.title}
                className="border border-bone/15 bg-bone/[0.04] p-6"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-light">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-xl text-bone">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <ButtonLink
            href={routes.lab[locale]}
            variant="secondary"
            arrow="right"
            track="home_lab_cta"
            className="text-bone"
          >
            {home.lab.cta}
          </ButtonLink>
        </div>
      </Section>

      <Section tone="bone">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={home.insights.eyebrow}
            title={home.insights.title}
            intro={home.insights.intro}
          />
          <ButtonLink
            href={routes.insights[locale]}
            variant="link"
            arrow="right"
            track="home_insights_all"
            className="shrink-0"
          >
            {content.common.readAll}
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2" data-reveal-group>
          {content.insights.articles.map((article) => {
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

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow={home.faq.eyebrow}
            title={home.faq.title}
          />
          <FaqList items={home.faq.items} />
        </div>
      </Section>

      <div id="contact">
        <CtaBand
          locale={locale}
          title={home.cta.title}
          body={home.cta.body}
          primary={home.cta.primary}
          secondary={home.cta.secondary}
        />
      </div>
    </>
  )
}
