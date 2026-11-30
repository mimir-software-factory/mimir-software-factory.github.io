import type { Metadata } from 'next'
import { ResourcesPage } from '@/components/pages/ResourcesPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'resources',
  title: content.seo.resources.title,
  description: content.seo.resources.description,
})

export default function Page() {
  return <ResourcesPage locale="pt" />
}
