import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/pages/ServiceDetailPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'agenticAi',
  title: content.seo.agenticAi.title,
  description: content.seo.agenticAi.description,
  image: '/og/agentic-ai-pt.png',
})

export default function Page() {
  return <ServiceDetailPage locale="pt" serviceKey="agenticAi" />
}
