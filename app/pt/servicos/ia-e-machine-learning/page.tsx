import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/pages/ServiceDetailPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'aiMl',
  title: content.seo.aiMl.title,
  description: content.seo.aiMl.description,
})

export default function Page() {
  return <ServiceDetailPage locale="pt" serviceKey="aiMl" />
}
