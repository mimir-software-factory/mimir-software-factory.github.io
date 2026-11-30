import { describe, expect, it } from 'vitest'
import { absoluteUrl, languageAlternates, pageMetadata } from '@/lib/seo'
import { siteUrl } from '@/lib/site'

describe('absoluteUrl', () => {
  it('joins paths against the site origin', () => {
    expect(absoluteUrl('/pt/')).toBe(`${siteUrl}/pt/`)
  })
})

describe('languageAlternates', () => {
  it('returns all three locales plus x-default', () => {
    const alternates = languageAlternates('agenticAi')
    expect(alternates).toEqual({
      'en-AU': `${siteUrl}/services/agentic-ai/`,
      'pt-BR': `${siteUrl}/pt/servicos/ia-agentica/`,
      'es-419': `${siteUrl}/es/servicios/ia-agentica/`,
      'x-default': `${siteUrl}/services/agentic-ai/`,
    })
  })
})

describe('pageMetadata', () => {
  it('sets canonical, hreflang, Open Graph and Twitter tags', () => {
    const meta = pageMetadata({
      locale: 'pt',
      routeKey: 'resources',
      title: 'Recursos',
      description: 'Modelos gratuitos.',
    })

    expect(meta.alternates?.canonical).toBe(`${siteUrl}/pt/recursos/`)
    expect(Object.keys(meta.alternates?.languages ?? {})).toHaveLength(4)
    expect(meta.openGraph?.url).toBe(`${siteUrl}/pt/recursos/`)
    expect(meta.openGraph?.locale).toBe('pt_BR')
    expect((meta.twitter as { card?: string } | undefined)?.card).toBe('summary_large_image')
    expect(meta.twitter?.images).toEqual([`${siteUrl}/og/pt.png`])
  })

  it('honours a custom image and noindex', () => {
    const meta = pageMetadata({
      locale: 'en',
      routeKey: 'articleContracts',
      title: 'Data contracts',
      description: 'A practical guide.',
      image: '/og/articles/contracts-en.png',
      type: 'article',
      publishedTime: '2026-11-26',
      noindex: true,
    })

    expect(meta.openGraph?.images).toEqual([
      expect.objectContaining({ url: `${siteUrl}/og/articles/contracts-en.png` }),
    ])
    expect(meta.robots).toEqual({ index: false, follow: false })
    expect(meta.openGraph).toMatchObject({ type: 'article', publishedTime: '2026-11-26' })
  })

  it('supports absolute titles for the home page', () => {
    const meta = pageMetadata({
      locale: 'en',
      routeKey: 'home',
      title: 'Mímir Software Factory',
      description: 'Data and AI.',
      absoluteTitle: true,
    })
    expect(meta.title).toEqual({ absolute: 'Mímir Software Factory' })
  })
})
