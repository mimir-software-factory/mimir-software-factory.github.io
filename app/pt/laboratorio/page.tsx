import type { Metadata } from 'next'
import { LabPage } from '@/components/pages/LabPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'lab',
  title: content.seo.lab.title,
  description: content.seo.lab.description,
})

export default function Page() {
  return <LabPage locale="pt" />
}
