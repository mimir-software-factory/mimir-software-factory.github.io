import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/LegalPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('es')

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  routeKey: 'privacy',
  title: content.seo.privacy.title,
  description: content.seo.privacy.description,
})

export default function Page() {
  return <LegalPage locale="es" doc="privacy" />
}
