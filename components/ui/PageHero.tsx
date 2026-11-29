import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'

interface PageHeroProps {
  eyebrow: string
  title: string
  intro?: string
  children?: ReactNode
  crumbs?: Crumb[]
  tone?: 'light' | 'dark'
  accent?: string
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  crumbs,
  tone = 'light',
  accent = '01',
}: PageHeroProps) {
  const dark = tone === 'dark'
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? 'bg-ink text-bone' : 'bg-bone text-ink'
      }`}
    >
      {dark ? (
        <div className="pointer-events-none absolute inset-0 grid-fade" aria-hidden="true" />
      ) : (
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(217,211,196,.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,211,196,.35) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at 70% 20%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 20%, black 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
      )}
      <div className="container-page relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        {crumbs ? <Breadcrumbs items={crumbs} tone={dark ? 'dark' : 'light'} /> : null}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className={`eyebrow ${dark ? 'text-accent-light' : 'text-accent-dark'}`}>
              {eyebrow}
            </p>
            <h1
              className={`mt-5 text-4xl sm:text-5xl lg:text-6xl ${
                dark ? 'text-bone' : 'text-ink'
              }`}
            >
              {title}
            </h1>
            {intro ? (
              <p
                className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
                  dark ? 'text-bone/70' : 'text-slate'
                }`}
              >
                {intro}
              </p>
            ) : null}
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          <span
            className={`hidden font-mono text-xs tracking-[0.2em] lg:block ${
              dark ? 'text-bone/65' : 'text-slate'
            }`}
            aria-hidden="true"
          >
            {accent}
          </span>
        </div>
      </div>
      <div className={`h-1 w-full ${dark ? 'bg-bone/10' : 'bg-line'}`} />
    </section>
  )
}
