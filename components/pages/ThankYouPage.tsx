import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { socialLinks } from '@/lib/site'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/ButtonLink'

export function ThankYouPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const page = content.thankYou

  return (
    <Section tone="bone">
      <div className="mx-auto max-w-3xl border border-line bg-paper p-8 text-center sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-deep/10 text-deep">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 eyebrow text-accent-dark">{page.eyebrow}</p>
        <h1 className="mt-4 text-4xl text-ink sm:text-5xl">{page.title}</h1>
        <p className="mt-5 text-base leading-relaxed text-slate">{page.body}</p>

        <div className="mt-10 border-t border-line pt-8 text-left">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
            {page.nextTitle}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate">
            {page.nextSteps.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink
            href={routes.audit[locale]}
            variant="ink"
            arrow="right"
            track="thankyou_audit"
          >
            {content.common.exploreAudit}
          </ButtonLink>
          <ButtonLink
            href={routes.lab[locale]}
            variant="secondary"
            arrow="right"
            track="thankyou_lab"
          >
            {content.common.viewLab}
          </ButtonLink>
        </div>

        <Link
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-dark hover:text-accent"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  )
}
