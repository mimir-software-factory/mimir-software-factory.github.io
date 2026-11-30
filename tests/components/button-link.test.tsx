import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ButtonLink } from '@/components/ui/ButtonLink'

describe('ButtonLink', () => {
  it('renders an internal link with tracking metadata', () => {
    render(
      <ButtonLink href="/services/" track="nav_services" arrow="right">
        Services
      </ButtonLink>,
    )
    const link = screen.getByRole('link', { name: /services/i })
    expect(link).toHaveAttribute('href', '/services/')
    expect(link).toHaveAttribute('data-track', 'nav_services')
    expect(link).not.toHaveAttribute('target')
  })

  it('opens external links in a new tab safely', () => {
    render(
      <ButtonLink href="https://example.com/profile" arrow="up-right">
        Profile
      </ButtonLink>,
    )
    const link = screen.getByRole('link', { name: /profile/i })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('supports custom aria labels', () => {
    render(
      <ButtonLink href="/contact/" ariaLabel="Contact Mímir">
        Contact
      </ButtonLink>,
    )
    expect(screen.getByRole('link', { name: 'Contact Mímir' })).toHaveAttribute(
      'href',
      '/contact/',
    )
  })
})
