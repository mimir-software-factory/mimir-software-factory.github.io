import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/icons/BrandIcons'
import { localesFor, routes } from '@/lib/i18n/routes'
import type { Locale, SiteContent } from '@/lib/i18n/types'
import { siteEmail, socialLinks } from '@/lib/site'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

export function Footer({
  locale,
  content,
}: {
  locale: Locale
  content: SiteContent
}) {
  const serviceLinks = [
    { label: content.services.audit.eyebrow, href: routes.audit[locale] },
    { label: content.services.dataPlatforms.eyebrow, href: routes.dataPlatforms[locale] },
    { label: content.services.aiMl.eyebrow, href: routes.aiMl[locale] },
    { label: content.services.agenticAi.eyebrow, href: routes.agenticAi[locale] },
  ]

  if (localesFor('product').includes(locale)) {
    serviceLinks.push({ label: content.nav.product, href: routes.product[locale] })
  }

  const companyLinks = [
    { label: content.nav.about, href: routes.about[locale] },
    { label: content.nav.caseStudies, href: routes.caseStudies[locale] },
    { label: content.nav.lab, href: routes.lab[locale] },
    { label: content.nav.insights, href: routes.insights[locale] },
    { label: content.nav.resources, href: routes.resources[locale] },
    { label: content.nav.contact, href: routes.contact[locale] },
  ]

  return (
    <footer className="bg-ink text-bone">
      <div className="container-page pt-14 pb-8 lg:pt-20">
        <div className="grid gap-10 border-b border-bone/12 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo locale={locale} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/60">
              {content.footer.blurb}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.footer.linkedin}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/15 text-bone/60 transition-colors hover:border-accent-light hover:text-accent-light"
                data-track="social_linkedin"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.footer.instagram}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/15 text-bone/60 transition-colors hover:border-accent-light hover:text-accent-light"
                data-track="social_instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.footer.github}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/15 text-bone/60 transition-colors hover:border-accent-light hover:text-accent-light"
                data-track="social_github"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
              {content.footer.services}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/65 transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
              {content.footer.company}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/65 transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65">
              {content.footer.contact}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteEmail}`}
                  className="inline-flex items-center gap-2 text-bone/65 transition-colors hover:text-bone"
                  data-track="footer_email"
                >
                  <Mail className="h-4 w-4 text-accent-light" aria-hidden="true" />
                  {siteEmail}
                </a>
              </li>
              <li className="flex items-start gap-2 text-bone/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                <span>{content.footer.location}</span>
              </li>
            </ul>
            <Link
              href={routes.contact[locale]}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light transition-colors hover:text-bone"
              data-track="footer_cta"
            >
              {content.nav.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-bone/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {content.brand.name}. {content.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={routes.privacy[locale]}
              className="transition-colors hover:text-bone"
            >
              {content.footer.privacy}
            </Link>
            <Link
              href={routes.terms[locale]}
              className="transition-colors hover:text-bone"
            >
              {content.footer.terms}
            </Link>
            <LanguageSwitcher
              locale={locale}
              label={content.nav.language}
              tone="dark"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
