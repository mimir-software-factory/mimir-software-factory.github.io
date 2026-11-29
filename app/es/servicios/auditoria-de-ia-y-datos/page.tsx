import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/pages/ServiceDetailPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('es')

export const metadata: Metadata = pageMetadata({
  locale: 'es',
  routeKey: 'audit',
  title: content.seo.audit.title,
  description: content.seo.audit.description,
})

export default function Page() {
  return <ServiceDetailPage locale="es" serviceKey="audit" />
}
