import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductPage } from '@/components/pages/ProductPage'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

const content = getContent('en')

export const metadata: Metadata = content.product
  ? pageMetadata({
      locale: 'en',
      routeKey: 'product',
      title: content.product.seo.title,
      description: content.product.seo.description,
      image: '/og/product-en.png',
    })
  : {}

export default function Page() {
  if (!content.product) notFound()
  return <ProductPage locale="en" />
}
