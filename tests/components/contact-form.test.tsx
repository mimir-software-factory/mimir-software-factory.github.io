import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactForm } from '@/components/forms/ContactForm'
import { getContent } from '@/lib/i18n'

vi.mock('@/lib/analytics', () => ({
  track: vi.fn(),
}))

const content = getContent('en')
const labels = content.contact.form

function renderForm() {
  return render(
    <ContactForm
      locale="en"
      labels={labels}
      privacyHref="/legal/privacy/"
      thankYouPath="/thank-you/"
    />,
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('ContactForm validation', () => {
  it('blocks an empty submit and announces the errors', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderForm()

    await user.click(screen.getByRole('button', { name: labels.submit }))

    expect(screen.getByRole('alert')).toHaveTextContent(labels.required)
    expect(document.getElementById('contact-name-error')).toHaveTextContent(labels.required)
    expect(document.getElementById('contact-email-error')).toHaveTextContent(labels.invalidEmail)
    expect(document.getElementById('contact-message-error')).toHaveTextContent(labels.shortMessage)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects an invalid email and a short message', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn())
    renderForm()

    await user.type(screen.getByLabelText(labels.name, { exact: false }), 'Ana')
    await user.type(screen.getByLabelText(labels.email, { exact: false }), 'not-an-email')
    await user.type(screen.getByLabelText(labels.message, { exact: false }), 'Too short')
    await user.click(screen.getByLabelText(labels.consent, { exact: false }))
    await user.click(screen.getByRole('button', { name: labels.submit }))

    expect(document.getElementById('contact-email-error')).toHaveTextContent(labels.invalidEmail)
    expect(document.getElementById('contact-message-error')).toHaveTextContent(labels.shortMessage)
  })
})

describe('ContactForm network handling', () => {
  it('shows a localized error and an email fallback when the request fails', async () => {
    const user = userEvent.setup()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('network down')),
    )
    renderForm()

    await user.type(screen.getByLabelText(labels.name, { exact: false }), 'Ana Silva')
    await user.type(screen.getByLabelText(labels.email, { exact: false }), 'ana@example.com')
    await user.type(
      screen.getByLabelText(labels.message, { exact: false }),
      'A detailed message that is comfortably longer than twenty characters.',
    )
    await user.click(screen.getByLabelText(labels.consent, { exact: false }))
    await user.click(screen.getByRole('button', { name: labels.submit }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(labels.serverError)
    })
    expect(screen.getByRole('link', { name: labels.emailFallback })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:/),
    )
  })
})
