import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { ButtonLink } from './ButtonLink'

export function CtaBand({
  locale,
  title,
  body,
  primary,
  secondary,
}: {
  locale: Locale
  title: string
  body: string
  primary: string
  secondary: string
}) {
  return (
    <section className="bg-ink text-bone">
      <div className="container-page section-pad">
        <div className="grid gap-10 border-y border-bone/15 py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:py-14">
          <div className="max-w-3xl">
            <p className="eyebrow text-accent-light">Mímir Software Factory</p>
            <h2 className="mt-4 text-3xl text-bone sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/70 sm:text-lg">
              {body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <ButtonLink
              href={routes.contact[locale]}
              variant="primary"
              arrow="up-right"
              track="cta_band_primary"
            >
              {primary}
            </ButtonLink>
            <ButtonLink
              href={routes.audit[locale]}
              variant="secondary"
              arrow="right"
              track="cta_band_secondary"
              className="text-bone"
            >
              {secondary}
            </ButtonLink>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          <span>{getContent(locale).common.locations}</span>
        </div>
      </div>
    </section>
  )
}
