import type { Metadata } from 'next'
import { CaseStudiesPage } from '@/components/pages/CaseStudiesPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('en')

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  routeKey: 'caseStudies',
  title: content.seo.caseStudies.title,
  description: content.seo.caseStudies.description,
})

export default function Page() {
  return <CaseStudiesPage locale="en" />
}
