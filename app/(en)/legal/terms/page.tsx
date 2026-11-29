import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('en')

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  routeKey: 'terms',
  title: content.seo.terms.title,
  description: content.seo.terms.description,
})

export default function Page() {
  return <LegalPage locale="en" doc="terms" />
}
