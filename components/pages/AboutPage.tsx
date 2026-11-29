import Image from 'next/image'
import { Check } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { socialLinks } from '@/lib/site'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CtaBand } from '@/components/ui/CtaBand'

export function AboutPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const about = content.about

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        intro={about.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.about },
        ]}
        accent="06"
      >
        <ButtonLink
          href={routes.contact[locale]}
          variant="primary"
          arrow="up-right"
          track="about_hero_primary"
        >
          {content.common.startConversation}
        </ButtonLink>
        <ButtonLink
          href={socialLinks.founderLinkedin}
          variant="secondary"
          arrow="up-right"
          external
          track="about_hero_linkedin"
        >
          LinkedIn
        </ButtonLink>
      </PageHero>

      <Section tone="bone">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading title={about.storyTitle} />
          <div className="space-y-5 border-t border-line pt-6 text-base leading-relaxed text-slate sm:text-lg">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title={about.valuesTitle} />
        <div className="mt-12 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((value, index) => (
            <div key={value.title} className="bg-paper p-6">
              <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-xl text-ink">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{value.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-accent-light">{about.founderTitle}</p>
            <h2 className="mt-4 text-3xl text-bone sm:text-4xl">{about.founderName}</h2>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/65">
              {about.founderRole}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/70">
              {about.founderBody}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={socialLinks.founderLinkedin}
                variant="secondary"
                arrow="up-right"
                external
                track="about_founder_linkedin"
                className="text-bone"
              >
                LinkedIn
              </ButtonLink>
              <ButtonLink
                href={socialLinks.github}
                variant="secondary"
                arrow="up-right"
                external
                track="about_founder_github"
                className="text-bone"
              >
                GitHub
              </ButtonLink>
            </div>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/65">
              {about.languagesBody}
            </p>
          </div>

          <div className="border border-bone/15 bg-bone/[0.03] p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-4xl text-accent-light">
                LA
              </div>
              <Image
                src="/brand/mimir-mark-light.webp"
                alt=""
                width={900}
                height={442}
                className="h-10 w-auto opacity-60"
              />
            </div>
            <h3 className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
              {about.credentialsTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-bone/70">
              {about.credentials.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="bone">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title={about.guaranteesTitle} />
          <ul className="border-t border-line">
            {about.guarantees.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-line py-5 text-base leading-relaxed text-slate"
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

      <CtaBand
        locale={locale}
        title={about.ctaTitle}
        body={about.ctaBody}
        primary={content.common.startConversation}
        secondary={content.common.exploreAudit}
      />
    </>
  )
}
