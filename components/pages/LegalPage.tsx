import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'
import { siteEmail } from '@/lib/site'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'

export function LegalPage({
  locale,
  doc,
}: {
  locale: Locale
  doc: 'privacy' | 'terms'
}) {
  const content = getContent(locale)
  const document = content.legal[doc]
  return (
    <>
      <PageHero
        eyebrow={content.footer.legal}
        title={document.title}
        intro={document.intro}
        crumbs={[
          { label: content.nav.home, href: routes.home[locale] },
          { label: document.title },
        ]}
        accent="10"
      />

      <Section tone="paper">
        <article className="mx-auto max-w-3xl prose-editorial">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            {document.updated}
          </p>
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <div className="mt-12 border-t border-line pt-6 text-sm text-slate">
            <a
              href={`mailto:${siteEmail}`}
              className="font-medium text-accent-dark underline"
            >
              {siteEmail}
            </a>
          </div>
        </article>
      </Section>
    </>
  )
}
