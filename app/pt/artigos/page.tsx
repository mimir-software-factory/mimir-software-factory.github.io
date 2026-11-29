import type { Metadata } from 'next'
import { InsightsPage } from '@/components/pages/InsightsPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'insights',
  title: content.seo.insights.title,
  description: content.seo.insights.description,
})

export default function Page() {
  return <InsightsPage locale="pt" />
}
