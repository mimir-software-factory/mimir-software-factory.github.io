import { Clock, Mail, MapPin } from 'lucide-react'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { siteEmail } from '@/lib/site'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { ContactForm } from '@/components/forms/ContactForm'
import { BookingCard } from '@/components/forms/BookingCard'

export function ContactPage({ locale }: { locale: Locale }) {
  const content = getContent(locale)
  const contact = content.contact

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        intro={contact.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: content.nav.contact },
        ]}
        accent="09"
      />

      <Section tone="bone">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-2xl text-ink">{contact.formTitle}</h2>
            <p className="mt-2 text-sm text-slate">{contact.intro}</p>
            <div className="mt-7">
              <ContactForm
                locale={locale}
                labels={contact.form}
                privacyHref={routes.privacy[locale]}
                thankYouPath={routes.thankYou[locale]}
              />
            </div>
          </div>

          <div className="space-y-5">
            <div className="border border-line bg-paper p-6 sm:p-8">
              <h2 className="text-2xl text-ink">{contact.infoTitle}</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                      {contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteEmail}`}
                      className="mt-1 block font-medium text-ink transition-colors hover:text-accent-dark"
                    >
                      {siteEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                      {contact.locationLabel}
                    </p>
                    <p className="mt-1 text-slate">{content.footer.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate">
                      {contact.responseLabel}
                    </p>
                    <p className="mt-1 text-slate">{contact.responseValue}</p>
                  </div>
                </li>
              </ul>
            </div>

            <BookingCard content={content} />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl text-ink sm:text-4xl">{contact.nextTitle}</h2>
          </div>
          <ol className="border-t border-line">
            {contact.nextSteps.map((step) => (
              <li
                key={step.number}
                className="grid gap-4 border-b border-line py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-accent-dark">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  )
}
