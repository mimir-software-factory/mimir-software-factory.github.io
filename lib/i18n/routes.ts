import { locales } from './config'
import type { Locale, RouteKey } from './types'

export const articleSlugs = {
  pilots: {
    en: 'why-ai-pilots-stall',
    pt: 'por-que-pilotos-de-ia-param',
    es: 'por-que-los-pilotos-de-ia-se-estancan',
  },
  lakehouse: {
    en: 'pragmatic-lakehouse-reference-architecture',
    pt: 'arquitetura-lakehouse-pragmatica',
    es: 'arquitectura-lakehouse-pragmatica',
  },
  contracts: {
    en: 'data-contracts-in-practice',
    pt: 'contratos-de-dados-na-pratica',
    es: 'contratos-de-datos-en-la-practica',
  },
} as const

export const caseStudySlugs = {
  lender: {
    en: 'from-siloed-systems-to-governed-lakehouse',
    pt: 'de-sistemas-em-silos-ao-lakehouse-governado',
    es: 'de-sistemas-en-silos-al-lakehouse-gobernado',
  },
} as const

export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { en: '/', pt: '/pt/', es: '/es/' },
  services: { en: '/services/', pt: '/pt/servicos/', es: '/es/servicios/' },
  audit: {
    en: '/services/ai-data-audit/',
    pt: '/pt/servicos/auditoria-de-ia-e-dados/',
    es: '/es/servicios/auditoria-de-ia-y-datos/',
  },
  dataPlatforms: {
    en: '/services/data-platforms/',
    pt: '/pt/servicos/plataformas-de-dados/',
    es: '/es/servicios/plataformas-de-datos/',
  },
  aiMl: {
    en: '/services/ai-ml/',
    pt: '/pt/servicos/ia-e-machine-learning/',
    es: '/es/servicios/ia-y-machine-learning/',
  },
  agenticAi: {
    en: '/services/agentic-ai/',
    pt: '/pt/servicos/ia-agentica/',
    es: '/es/servicios/ia-agentica/',
  },
  product: {
    en: '/products/data-foundation/',
    pt: '/pt/produtos/data-foundation/',
    es: '/es/productos/data-foundation/',
  },
  about: { en: '/about/', pt: '/pt/sobre/', es: '/es/sobre-nosotros/' },
  lab: { en: '/lab/', pt: '/pt/laboratorio/', es: '/es/laboratorio/' },
  insights: { en: '/insights/', pt: '/pt/artigos/', es: '/es/articulos/' },
  resources: { en: '/resources/', pt: '/pt/recursos/', es: '/es/recursos/' },
  contact: { en: '/contact/', pt: '/pt/contato/', es: '/es/contacto/' },
  privacy: {
    en: '/legal/privacy/',
    pt: '/pt/legal/privacidade/',
    es: '/es/legal/privacidad/',
  },
  terms: {
    en: '/legal/terms/',
    pt: '/pt/legal/termos/',
    es: '/es/legal/terminos/',
  },
  thankYou: { en: '/thank-you/', pt: '/pt/obrigado/', es: '/es/gracias/' },
  articlePilots: {
    en: `/insights/${articleSlugs.pilots.en}/`,
    pt: `/pt/artigos/${articleSlugs.pilots.pt}/`,
    es: `/es/articulos/${articleSlugs.pilots.es}/`,
  },
  articleLakehouse: {
    en: `/insights/${articleSlugs.lakehouse.en}/`,
    pt: `/pt/artigos/${articleSlugs.lakehouse.pt}/`,
    es: `/es/articulos/${articleSlugs.lakehouse.es}/`,
  },
  articleContracts: {
    en: `/insights/${articleSlugs.contracts.en}/`,
    pt: `/pt/artigos/${articleSlugs.contracts.pt}/`,
    es: `/es/articulos/${articleSlugs.contracts.es}/`,
  },
  caseStudies: {
    en: '/case-studies/',
    pt: '/pt/estudos-de-caso/',
    es: '/es/casos-de-estudio/',
  },
  caseStudyLender: {
    en: `/case-studies/${caseStudySlugs.lender.en}/`,
    pt: `/pt/estudos-de-caso/${caseStudySlugs.lender.pt}/`,
    es: `/es/casos-de-estudio/${caseStudySlugs.lender.es}/`,
  },
}

export const primaryNav: RouteKey[] = [
  'services',
  'product',
  'caseStudies',
  'about',
  'insights',
  'resources',
  'contact',
]

/**
 * Locales that currently have content for a route. The product and case-study
 * pages ship in all three locales; this hook remains the mechanism for routes
 * that start English-first.
 */
export const productLocales: Locale[] = [...locales]

export function localesFor(key: RouteKey): Locale[] {
  return key === 'product' ? productLocales : locales
}

export function routeFor(key: RouteKey, locale: Locale): string {
  return routes[key][locale]
}

export function normalizePath(path: string): string {
  if (!path) return '/'
  const withLeading = path.startsWith('/') ? path : `/${path}`
  if (withLeading === '/') return '/'
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

const pathEntries = Object.entries(routes).flatMap(([key, paths]) =>
  Object.values(paths).map((path) => [normalizePath(path), key as RouteKey] as const),
)

export const pathToRouteKey: Record<string, RouteKey> = Object.fromEntries(pathEntries)

export function routeKeyForPath(pathname: string): RouteKey {
  return pathToRouteKey[normalizePath(pathname)] ?? 'home'
}
