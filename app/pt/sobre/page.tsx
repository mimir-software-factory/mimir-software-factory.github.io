import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('pt')

export const metadata: Metadata = pageMetadata({
  locale: 'pt',
  routeKey: 'about',
  title: content.seo.about.title,
  description: content.seo.about.description,
})

export default function Page() {
  return <AboutPage locale="pt" />
}
