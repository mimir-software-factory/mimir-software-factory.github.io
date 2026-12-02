import { siteEmail, siteUrl, socialLinks, company } from './site'
import { absoluteUrl } from './seo'
import { localeConfig } from './i18n/config'
import { routes } from './i18n/routes'
import type { ArticleContent, CaseStudyContent, Locale, RouteKey } from './i18n/types'

export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`
export const founderId = `${siteUrl}/#founder`

export function organizationSchema(locale: Locale, description: string) {
  const services = [
    {
      name: locale === 'pt' ? 'Auditoria de IA e Dados' : locale === 'es' ? 'Auditoría de IA y Datos' : 'AI & Data Audit',
      description:
        locale === 'pt'
          ? 'Auditoria de duas semanas para priorizar casos de uso, avaliar dados e produzir um plano de entrega.'
          : locale === 'es'
            ? 'Auditoría de dos semanas para priorizar casos de uso, evaluar datos y producir una hoja de ruta de entrega.'
            : 'A two-week audit to prioritise use cases, assess data readiness and produce a delivery roadmap.',
      url: absoluteUrl(routes.audit[locale]),
    },
    {
      name: locale === 'pt' ? 'Plataformas de Dados' : locale === 'es' ? 'Plataformas de Datos' : 'Data Platforms',
      description:
        locale === 'pt'
          ? 'Plataformas de dados pragmáticas, pipelines confiáveis e transição para o time.'
          : locale === 'es'
            ? 'Plataformas de datos pragmáticas, pipelines confiables y transición al equipo.'
            : 'Pragmatic data platforms, reliable pipelines and handover to the team.',
      url: absoluteUrl(routes.dataPlatforms[locale]),
    },
    {
      name: locale === 'pt' ? 'Engenharia de IA e ML' : locale === 'es' ? 'Ingeniería de IA y ML' : 'AI/ML Engineering',
      description:
        locale === 'pt'
          ? 'Avaliação, implantação, monitoramento e transição de um caso de uso de IA para produção.'
          : locale === 'es'
            ? 'Evaluación, despliegue, monitoreo y transición de un caso de uso de IA a producción.'
            : 'Evaluation, deployment, monitoring and handover for one production AI use case.',
      url: absoluteUrl(routes.aiMl[locale]),
    },
    {
      name: locale === 'pt' ? 'IA Agêntica' : locale === 'es' ? 'IA Agéntica' : 'Agentic AI',
      description:
        locale === 'pt'
          ? 'Agentes de IA em produção com ferramentas, guardrails, avaliação e um modelo operacional claro.'
          : locale === 'es'
            ? 'Agentes de IA en producción con herramientas, guardrails, evaluación y un modelo operativo claro.'
            : 'Production AI agents with tools, guardrails, evaluation and a clear operating model.',
      url: absoluteUrl(routes.agenticAi[locale]),
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: absoluteUrl('/brand/mimir-mark.png'),
    image: absoluteUrl(`/og/${locale}.png`),
    description,
    email: siteEmail,
    foundingDate: company.foundingDate,
    founder: { '@id': founderId },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sydney',
      addressRegion: 'NSW',
      addressCountry: 'AU',
    },
    areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: ['en-AU', 'pt-BR', 'es-419'],
    knowsAbout: [
      'Data engineering',
      'Data platforms',
      'Analytics engineering',
      'Machine learning',
      'Large language models',
      'Agentic AI',
      'MLOps',
      'Cloud data architecture',
    ],
    sameAs: [socialLinks.linkedin, socialLinks.instagram, socialLinks.github],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name:
        locale === 'pt'
          ? 'Serviços de dados e IA'
          : locale === 'es'
            ? 'Servicios de datos e IA'
            : 'Data & AI services',
      itemListElement: services.map((service) => ({
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: service.url,
      })),
    },
  }
}

export function personSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': founderId,
    name: 'Leandro Alves',
    jobTitle:
      locale === 'pt'
        ? 'Fundador e consultor principal'
        : locale === 'es'
          ? 'Fundador y consultor principal'
          : 'Founder & principal consultant',
    url: absoluteUrl(routes.about[locale]),
    worksFor: { '@id': organizationId },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidade Federal de Santa Catarina (UFSC)',
    },
    knowsLanguage: ['pt-BR', 'en-AU', 'es-419'],
    knowsAbout: [
      'Data engineering',
      'Data platforms',
      'Machine learning',
      'MLOps',
      'LLM evaluation',
      'Agentic AI',
    ],
  }
}

export function websiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteUrl,
    name: company.name,
    inLanguage: localeConfig[locale].htmlLang,
    publisher: { '@id': organizationId },
  }
}

export function serviceSchema({
  locale,
  routeKey,
  name,
  description,
}: {
  locale: Locale
  routeKey: RouteKey
  name: string
  description: string
}) {
  const url = absoluteUrl(routes[routeKey][locale])
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    serviceType: name,
    url,
    inLanguage: localeConfig[locale].htmlLang,
    provider: { '@id': organizationId },
    areaServed: company.regions.map((region) => ({ '@type': 'Place', name: region })),
  }
}

export function softwareProductSchema({
  locale,
  name,
  description,
  features,
}: {
  locale: Locale
  name: string
  description: string
  features: string[]
}) {
  const url = absoluteUrl(routes.product[locale])
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareProduct',
    '@id': `${url}#product`,
    name,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'AWS, Kubernetes',
    url,
    inLanguage: localeConfig[locale].htmlLang,
    provider: { '@id': organizationId },
    featureList: features,
  }
}

export function articleSchema(
  article: ArticleContent,
  locale: Locale,
  routeKey: RouteKey,
) {
  const url = absoluteUrl(routes[routeKey][locale])
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: localeConfig[locale].htmlLang,
    articleSection: article.category,
    author: { '@id': founderId },
    publisher: { '@id': organizationId },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: absoluteUrl(
      routeKey === 'articlePilots'
        ? `/og/articles/pilots-${locale}.png`
        : routeKey === 'articleLakehouse'
          ? `/og/articles/lakehouse-${locale}.png`
          : `/og/articles/contracts-${locale}.png`,
    ),
  }
}

export function caseStudySchema(
  study: CaseStudyContent,
  locale: Locale,
  routeKey: RouteKey,
) {
  const url = absoluteUrl(routes[routeKey][locale])
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: study.title,
    description: study.excerpt,
    datePublished: study.date,
    dateModified: study.date,
    inLanguage: localeConfig[locale].htmlLang,
    articleSection: study.category,
    author: { '@id': founderId },
    publisher: { '@id': organizationId },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: absoluteUrl(`/og/case-studies/lender-${locale}.png`),
  }
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  }
}
