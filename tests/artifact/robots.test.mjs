import { describe, expect, it } from 'vitest'
import { exists, read } from './support/helpers.mjs'

const robots = read('robots.txt')

describe('robots.txt', () => {
  it('exists and allows all crawlers', () => {
    expect(exists('robots.txt')).toBe(true)
    expect(robots).toContain('User-Agent: *')
    expect(robots).toContain('Allow: /')
  })

  it('declares the sitemap and host', () => {
    expect(robots).toMatch(/Sitemap: https:\/\/mimir-software-factory\.github\.io\/sitemap\.xml/)
    expect(robots).toContain('Host: mimir-software-factory.github.io')
  })

  it('explicitly allows search and AI crawlers', () => {
    for (const bot of [
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-SearchBot',
      'PerplexityBot',
      'Google-Extended',
    ]) {
      expect(robots, bot).toContain(`User-Agent: ${bot}`)
    }
  })

  it('does not block anything', () => {
    expect(robots).not.toMatch(/^Disallow:\s*\//m)
  })
})
