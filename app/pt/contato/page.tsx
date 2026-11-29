import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'contact',
  title: content.seo.contact.title,
  description: content.seo.contact.description,
})

export default function Page() {
  return <ContactPage locale="pt" />
}
