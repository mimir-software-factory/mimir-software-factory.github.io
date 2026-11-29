import { siteEmail, siteUrl, socialLinks, company } from './site'
import { absoluteUrl } from './seo'
import { localeConfig } from './i18n/config'
import { routes } from './i18n/routes'
import type { ArticleContent, Faq, Locale, RouteKey } from './i18n/types'

export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`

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
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': organizationId,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: absoluteUrl('/brand/mimir-mark.png'),
    image: absoluteUrl(`/og/${locale}.png`),
    description,
    email: siteEmail,
    foundingDate: company.foundingDate,
    founder: {
      '@type': 'Person',
      name: 'Leandro Alves',
      jobTitle:
        locale === 'pt'
          ? 'Fundador e consultor principal'
          : locale === 'es'
            ? 'Fundador y consultor principal'
            : 'Founder & principal consultant',
      sameAs: [socialLinks.founderLinkedin],
      alumniOf: 'Universidade Federal de Santa Catarina (UFSC)',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sydney',
      addressRegion: 'NSW',
      addressCountry: 'AU',
    },
    areaServed: company.regions.map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: ['en-AU', 'pt-BR', 'es-419'],
    sameAs: [socialLinks.linkedin, socialLinks.github, socialLinks.founderLinkedin],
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

export function faqSchema(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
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
    author: {
      '@type': 'Person',
      name: 'Leandro Alves',
      url: socialLinks.founderLinkedin,
    },
    publisher: { '@id': organizationId },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: absoluteUrl(`/og/${locale}.png`),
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
