import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { getContent } from '@/lib/i18n'
import { routes } from '@/lib/i18n/routes'

export default function NotFound() {
  const content = getContent('pt')
  return (
    <Section tone="bone">
      <div className="mx-auto max-w-2xl py-12 text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-accent-dark">404</p>
        <h1 className="mt-5 text-4xl text-ink sm:text-5xl">{content.notFound.title}</h1>
        <p className="mt-5 text-base leading-relaxed text-slate">{content.notFound.body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={routes.home.pt} variant="ink" arrow="right">
            {content.nav.home}
          </ButtonLink>
          <ButtonLink href={routes.services.pt} variant="secondary" arrow="right">
            {content.nav.services}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
