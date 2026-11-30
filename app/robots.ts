import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

/**
 * AI and search crawlers are explicitly allowed. For a small consultancy the
 * upside is visibility in ChatGPT, Perplexity and Claude answers; the site has
 * no gated content that training crawlers could leak.
 */
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: aiCrawlers,
        allow: '/',
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: new URL(siteUrl).host,
  }
}
