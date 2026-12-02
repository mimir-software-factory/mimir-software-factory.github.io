import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudyPage } from '@/components/pages/CaseStudyPage'
import { caseStudyOgImage, caseStudyRouteKeyForSlug, caseStudySlugs } from '@/lib/case-study'
import { getContent } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudySlugs('pt').map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const content = getContent('pt')
  const study = content.caseStudies.items.find((item) => item.slug === slug)
  const routeKey = caseStudyRouteKeyForSlug('pt', slug)
  if (!study || !routeKey) return {}
  return pageMetadata({
    locale: 'pt',
    routeKey,
    title: study.title,
    description: study.excerpt,
    type: 'article',
    publishedTime: study.date,
    absoluteTitle: true,
    image: caseStudyOgImage(routeKey, 'pt'),
  })
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const routeKey = caseStudyRouteKeyForSlug('pt', slug)
  if (!routeKey) notFound()
  return <CaseStudyPage locale="pt" slug={slug} routeKey={routeKey} />
}
