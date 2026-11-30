import { notFound } from 'next/navigation'
import { Check, X } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { softwareProductSchema } from '@/lib/schema'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FaqList } from '@/components/ui/FaqList'
import { CtaBand } from '@/components/ui/CtaBand'
import { LaneSolutionCarousel } from '@/components/ui/LaneSolutionCarousel'
import { StampedRepository } from '@/components/ui/StampedRepository'
import { ProductArchitecture } from '@/components/diagrams/ProductArchitecture'
import { FigureChart } from '@/components/ui/FigureChart'
import { JsonLd } from '@/components/seo/JsonLd'

export function ProductPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const product = content.product
  if (!product) notFound()

  return (
    <>
      <JsonLd
        data={softwareProductSchema({
          locale,
          name: 'data-foundation',
          description: product.seo.description,
          features: product.pillars.map((pillar) => pillar.title),
        })}
      />

      <PageHero
        eyebrow={product.eyebrow}
        title={product.title}
        intro={product.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.product },
        ]}
        accent="10"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="product_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
        <ButtonLink
          href={routes.audit[locale]}
          variant="secondary"
          arrow="right"
          track="product_hero_audit"
        >
          {content.common.exploreAudit}
        </ButtonLink>
      </PageHero>

      <div className="border-b border-line bg-paper">
        <div className="container-page flex flex-wrap items-center gap-x-5 gap-y-2 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            {product.note}
          </span>
          <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
          {product.chips.map((chip) => (
            <span key={chip} className="flex items-center gap-2 text-xs text-slate">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>
      </div>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow text-accent-light">{product.promiseTitle}</p>
            <p className="mt-4 font-display text-3xl leading-tight text-bone sm:text-4xl lg:text-5xl">
              {product.promiseStatement}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bone/70">
              {product.promiseBody}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.promisePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border border-bone/15 bg-bone/[0.03] p-4 text-sm leading-relaxed text-bone/75"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading title={product.problemTitle} intro={product.problemIntro} />
          <ul className="border-t border-line">
            {product.problemItems.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-line py-4 text-base leading-relaxed text-slate"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading title={product.visionTitle} intro={product.visionIntro} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {product.visionPhases.map((phase) => (
            <article key={phase.phase} className="card flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-dark">
                  {phase.phase}
                </span>
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate">
                  {phase.badge}
                </span>
              </div>
              <h3 className="mt-5 text-xl text-ink">{phase.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{phase.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">{product.visionNote}</p>
      </Section>

      <Section tone="paper">
        <SectionHeading title={product.pillarsTitle} intro={product.pillarsIntro} />
        <div className="mt-12 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {product.pillars.map((pillar) => (
            <div key={pillar.title} className="bg-paper p-6">
              <h3 className="text-xl text-ink">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="bone">
        <div className="max-w-3xl">
          <SectionHeading
            title={product.architectureTitle}
            intro={product.architectureIntro}
          />
        </div>
        <div className="mt-10">
          <ProductArchitecture caption={product.architectureCaption} />
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <SectionHeading title={product.chartTitle} intro={product.chartIntro} />
          <div>
            <FigureChart slug="readiness-profile" caption={product.chartCaption} />
            <p className="mt-4 text-xs leading-relaxed text-slate">{product.chartNote}</p>
          </div>
        </div>
      </Section>

      <Section tone="deep">
        <SectionHeading title={product.howTitle} intro={product.howIntro} tone="dark" />
        <div className="mt-12 grid gap-px border-y border-bone/15 bg-bone/15 sm:grid-cols-2 lg:grid-cols-4">
          {product.howSteps.map((step) => (
            <div key={step.number} className="bg-deep p-6">
              <span className="font-mono text-xs tracking-[0.18em] text-accent-light">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl text-bone">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="bone">
        <SectionHeading title={product.lanesTitle} intro={product.lanesIntro} />
        <div className="mt-10 border-t border-line pt-8">
          <h3 className="text-2xl text-ink sm:text-3xl">{product.solutionTitle}</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate">
            {product.solutionIntro}
          </p>
          <div className="mt-8">
            <LaneSolutionCarousel product={product} />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading title={product.repoTitle} intro={product.repoIntro} />
        <div className="mt-10">
          <StampedRepository product={product} />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title={product.offersTitle} intro={product.offersIntro} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {product.offers.map((offer) => (
            <article key={offer.id} className="card flex h-full flex-col p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-dark">
                {offer.id}
              </span>
              <h3 className="mt-4 text-2xl text-ink">{offer.name}</h3>
              <p className="mt-2 font-medium text-accent-dark">{offer.outcome}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate">{offer.description}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-slate">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">{product.offersNote}</p>
      </Section>

      <Section tone="bone">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={product.notThisTitle} />
          <ul className="border-t border-line">
            {product.notThis.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-line py-4 text-base leading-relaxed text-slate"
              >
                <X className="mt-1 h-4 w-4 shrink-0 text-slate/60" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={product.faqTitle} />
          <FaqList items={product.faqs} />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={product.ctaTitle}
        body={product.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
