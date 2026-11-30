import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/pages/ServiceDetailPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('en')

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  routeKey: 'agenticAi',
  title: content.seo.agenticAi.title,
  description: content.seo.agenticAi.description,
  image: '/og/agentic-ai-en.png',
})

export default function Page() {
  return <ServiceDetailPage locale="en" serviceKey="agenticAi" />
}
