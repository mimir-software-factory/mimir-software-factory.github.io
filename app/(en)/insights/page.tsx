import type { Metadata } from 'next'
import { InsightsPage } from '@/components/pages/InsightsPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('en')

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  routeKey: 'insights',
  title: content.seo.insights.title,
  description: content.seo.insights.description,
})

export default function Page() {
  return <InsightsPage locale="en" />
}
