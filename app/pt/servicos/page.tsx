import type { Metadata } from 'next'
import { ServicesHubPage } from '@/components/pages/ServicesHubPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'services',
  title: content.seo.services.title,
  description: content.seo.services.description,
})

export default function Page() {
  return <ServicesHubPage locale="pt" />
}
