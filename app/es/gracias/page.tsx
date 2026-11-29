import type { Metadata } from 'next'
import { ThankYouPage } from '@/components/pages/ThankYouPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('es')

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  routeKey: 'thankYou',
  title: content.thankYou.title,
  description: content.thankYou.body,
  noindex: true,
})

export default function Page() {
  return <ThankYouPage locale="es" />
}
