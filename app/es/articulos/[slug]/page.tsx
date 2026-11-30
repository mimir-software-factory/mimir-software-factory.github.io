import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/pages/ArticlePage'
import { articleOgImage, articleRouteKeyForSlug, articleSlugs } from '@/lib/article'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return articleSlugs('es').map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const content = getContent('es')
  const article = content.insights.articles.find((item) => item.slug === slug)
  const routeKey = articleRouteKeyForSlug('es', slug)
  if (!article || !routeKey) return {}
  return pageMetadata({
    locale: 'es',
    routeKey,
    title: article.title,
    description: article.excerpt,
    type: 'article',
    publishedTime: article.date,
    absoluteTitle: true,
    image: articleOgImage(routeKey, 'es'),
  })
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const routeKey = articleRouteKeyForSlug('es', slug)
  if (!routeKey) notFound()
  return <ArticlePage locale="es" slug={slug} routeKey={routeKey} />
}
