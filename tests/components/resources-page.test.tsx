import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ResourcesPage } from '@/components/pages/ResourcesPage'
import type { Locale } from '@/lib/i18n/types'
import { getContent } from '@/lib/i18n'

describe.each<Locale>(['en', 'pt', 'es'])('ResourcesPage (%s)', (locale) => {
  const content = getContent(locale)

  it('renders the localized hero and one card per template', () => {
    render(<ResourcesPage locale={locale} />)
    expect(screen.getByRole('heading', { level: 1, name: content.resources.title })).toBeVisible()
    for (const item of content.resources.items) {
      expect(screen.getByRole('heading', { level: 2, name: item.title })).toBeVisible()
    }
  })

  it('links each card to a downloadable markdown file for the locale', () => {
    render(<ResourcesPage locale={locale} />)
    const downloads = screen.getAllByRole('link', { name: content.common.download })
    expect(downloads).toHaveLength(6)
    for (const link of downloads) {
      expect(link).toHaveAttribute('download')
      expect(link).toHaveAttribute('data-track', 'resource_download')
      expect(link.getAttribute('href')).toMatch(
        new RegExp(`^/resources/${locale}/[a-z0-9-]+\\.xlsx$`),
      )
    }
  })

  it('explains that the templates are generic, not client deliverables', () => {
    render(<ResourcesPage locale={locale} />)
    expect(screen.getByText(content.resources.note)).toBeVisible()
  })
})
