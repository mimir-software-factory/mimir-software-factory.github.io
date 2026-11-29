import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'terms',
  title: content.seo.terms.title,
  description: content.seo.terms.description,
})

export default function Page() {
  return <LegalPage locale="pt" doc="terms" />
}
