import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AdvisorChat } from '@/components/survey/AdvisorChat'
import { getContent } from '@/lib/i18n'
import { formspreeEndpoint } from '@/lib/site'
import { track } from '@/lib/analytics'

vi.mock('@/lib/analytics', () => ({
  track: vi.fn(),
}))

const content = getContent('en')
const survey = content.home.survey

const links = {
  audit: '/services/ai-data-audit/',
  dataPlatforms: '/services/data-platforms/',
  aiMl: '/services/ai-ml/',
  agenticAi: '/services/agentic-ai/',
  product: '/products/data-foundation/',
}

function stubReducedMotion(reduce: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation((() => ({
    matches: reduce,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia)
}

function renderChat() {
  return render(
    <AdvisorChat
      locale="en"
      survey={survey}
      links={links}
      contactHref="/contact/"
      servicesHref="/services/"
      privacyHref="/legal/privacy/"
    />,
  )
}

async function answerToAudit(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: survey.startLabel }))
  await user.click(screen.getByRole('button', { name: survey.questions[0].choices[3].label }))
  await user.click(screen.getByRole('button', { name: survey.questions[1].choices[3].label }))
  await user.click(screen.getByRole('button', { name: survey.questions[2].choices[0].label }))
  await user.click(screen.getByRole('button', { name: survey.questions[3].choices[2].label }))
}

// The transcript is the only place where the visible conversation lives; the
// polite status region repeats each completed sentence for screen readers,
// so unscoped text queries would find two copies.
function log() {
  return screen.getByRole('log', { name: survey.transcriptLabel })
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('AdvisorChat under reduced motion', () => {
  it('runs the full survey instantly and recommends a starting point', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    renderChat()

    // The greeting is there immediately, no dots, no caret.
    expect(within(log()).getByText(survey.greeting)).toBeVisible()
    expect(document.querySelector('.typing-dots')).not.toBeInTheDocument()
    expect(document.querySelector('.typing-caret')).not.toBeInTheDocument()

    const start = screen.getByRole('button', { name: survey.startLabel })
    expect(start).toHaveAttribute('data-track', 'survey_start')
    await user.click(start)

    const answerPath = [
      survey.questions[0].choices[3], // lost
      survey.questions[1].choices[3], // unknown
      survey.questions[2].choices[0], // roadmap
      survey.questions[3].choices[2], // advise
    ]

    const first = screen.getByRole('button', { name: answerPath[0].label })
    expect(first).toHaveAttribute('data-track', 'survey_answer')
    expect(first).toHaveAttribute('data-track-value', 'stage:lost')

    for (const choice of answerPath) {
      await user.click(screen.getByRole('button', { name: choice.label }))
    }

    const transcript = log()
    expect(within(transcript).getByText(survey.results.audit.headline)).toBeVisible()
    const cta = screen.getByRole('link', { name: survey.results.audit.cta })
    expect(cta).toHaveAttribute('href', links.audit)
    expect(cta).toHaveAttribute('data-track', 'survey_result_cta')
    expect(cta).toHaveAttribute('data-track-value', 'audit')
    expect(screen.getByRole('link', { name: survey.discussLabel })).toHaveAttribute(
      'href',
      '/contact/',
    )
    expect(screen.getByRole('link', { name: survey.exploreAllLabel })).toHaveAttribute(
      'href',
      '/services/',
    )
    expect(track).toHaveBeenCalledWith('survey_result', { locale: 'en', outcome: 'audit' })

    // After the result the advisor asks for a name and email, and the last
    // completed sentence is the one announced to screen readers.
    expect(within(transcript).getByText(survey.email.question)).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent(survey.email.question)

    expect(screen.getByLabelText(survey.email.nameInputLabel)).toBeInTheDocument()
    expect(screen.getByLabelText(survey.email.inputLabel)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: survey.email.privacyLinkLabel })).toHaveAttribute(
      'href',
      '/legal/privacy/',
    )

    // Starting over resets the conversation to the greeting.
    await user.click(screen.getByRole('button', { name: survey.restartLabel }))
    expect(screen.getByRole('button', { name: survey.startLabel })).toBeVisible()
    expect(within(log()).queryByText(survey.results.audit.headline)).not.toBeInTheDocument()
    expect(
      screen.queryByLabelText(survey.email.inputLabel, { exact: false }),
    ).not.toBeInTheDocument()
  })

  it('recommends the productized package when the visitor prefers one', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    renderChat()

    await user.click(screen.getByRole('button', { name: survey.startLabel }))
    await user.click(screen.getByRole('button', { name: survey.questions[0].choices[0].label }))
    await user.click(screen.getByRole('button', { name: survey.questions[1].choices[0].label }))
    await user.click(screen.getByRole('button', { name: survey.questions[2].choices[1].label }))
    await user.click(screen.getByRole('button', { name: survey.questions[3].choices[0].label }))

    expect(within(log()).getByText(survey.results.product.headline)).toBeVisible()
    expect(screen.getByRole('link', { name: survey.results.product.cta })).toHaveAttribute(
      'href',
      links.product,
    )
    expect(track).toHaveBeenCalledWith('survey_result', { locale: 'en', outcome: 'product' })
  })

  it('validates the name and email before sending anything', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    renderChat()

    await answerToAudit(user)

    // Empty submit: both fields complain and nothing is sent.
    await user.click(screen.getByRole('button', { name: survey.email.sendLabel }))
    expect(screen.getByText(survey.email.nameRequiredLabel)).toBeInTheDocument()
    expect(screen.getByText(survey.email.invalidLabel)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()

    // A valid name with an invalid email still blocks the request.
    await user.type(screen.getByLabelText(survey.email.nameInputLabel), 'Ana')
    await user.click(screen.getByRole('button', { name: survey.email.sendLabel }))
    expect(screen.queryByText(survey.email.nameRequiredLabel)).not.toBeInTheDocument()
    expect(screen.getByText(survey.email.invalidLabel)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()

    // Fixing the address sends the recommendation.
    await user.type(screen.getByLabelText(survey.email.inputLabel), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: survey.email.sendLabel }))
    await within(log()).findByText(survey.email.doneMessage)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('sends the survey result with the name and email to the team', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    renderChat()

    await answerToAudit(user)
    await user.type(screen.getByLabelText(survey.email.nameInputLabel), 'Ana Silva')
    await user.type(screen.getByLabelText(survey.email.inputLabel), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: survey.email.sendLabel }))

    await within(log()).findByText(survey.email.doneMessage)

    // The recommendation email carries the identity and the full result.
    const [endpoint, options] = fetchMock.mock.calls[0]
    expect(endpoint).toBe(formspreeEndpoint)
    const body = (options as RequestInit).body as FormData
    expect(body.get('name')).toBe('Ana Silva')
    expect(body.get('email')).toBe('ana@example.com')
    expect(body.get('Recommendation')).toContain(survey.results.audit.headline)
    expect(body.get('Answers')).toContain(survey.questions[0].choices[3].label)

    // The visitor sees their details in the transcript plus a confirmation.
    expect(within(log()).getByText('Ana Silva · ana@example.com')).toBeVisible()
    expect(track).toHaveBeenCalledWith('survey_email_sent', { locale: 'en', outcome: 'audit' })
    expect(
      screen.queryByLabelText(survey.email.inputLabel, { exact: false }),
    ).not.toBeInTheDocument()
  })

  it('shows a friendly fallback when the email submission fails', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({ ok: false })
    vi.stubGlobal('fetch', fetchMock)
    renderChat()

    await answerToAudit(user)
    await user.type(screen.getByLabelText(survey.email.nameInputLabel), 'Ana')
    await user.type(screen.getByLabelText(survey.email.inputLabel), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: survey.email.sendLabel }))

    await screen.findByText(survey.email.errorMessage)
    expect(track).toHaveBeenCalledWith('survey_email_error', { locale: 'en', outcome: 'audit' })

    // The form stays available for another try.
    expect(screen.getByLabelText(survey.email.inputLabel)).toBeInTheDocument()
  })

  it('lets the visitor skip the email step politely', async () => {
    stubReducedMotion(true)
    const user = userEvent.setup()
    renderChat()

    await answerToAudit(user)
    await user.click(screen.getByRole('button', { name: survey.email.skipLabel }))

    expect(within(log()).getByText(survey.email.skippedMessage)).toBeVisible()
    expect(within(log()).getByText(survey.email.skipLabel)).toBeVisible()
    expect(track).toHaveBeenCalledWith('survey_email_skip', { locale: 'en', outcome: 'audit' })
    expect(
      screen.queryByLabelText(survey.email.inputLabel, { exact: false }),
    ).not.toBeInTheDocument()
  })

  it('exposes a labelled, silent transcript with sender names', () => {
    stubReducedMotion(true)
    renderChat()

    const transcript = log()
    expect(transcript).toHaveAttribute('aria-live', 'off')
    expect(within(transcript).getByText(`${survey.botLabel}:`)).toBeInTheDocument()
    expect(screen.getByRole('status')).toBeInTheDocument()
  })
})

describe('AdvisorChat typing simulation', () => {
  it('shows thinking dots, types the greeting, then offers the survey', async () => {
    stubReducedMotion(false)
    vi.useFakeTimers()
    renderChat()

    // Thinking dots come first.
    expect(document.querySelector('.typing-dots')).toBeInTheDocument()

    // After the thinking delay the caret starts typing.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_000)
    })
    const caret = log().querySelector('.typing-caret')
    expect(caret).toBeInTheDocument()

    // The partial text is decoration and stays out of the accessibility tree.
    const typed = caret?.parentElement ?? null
    expect(typed).toBeInTheDocument()
    expect(typed?.getAttribute('aria-hidden')).toBe('true')
    expect(typed?.textContent ?? '').not.toBe(survey.greeting)
    expect(survey.greeting.startsWith(typed?.textContent ?? '')).toBe(true)

    // Let the greeting finish. The completed sentence is announced once.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(15_000)
    })
    expect(within(log()).getByText(survey.greeting)).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent(survey.greeting)

    // The survey starts and the first question types itself out.
    fireEvent.click(screen.getByRole('button', { name: survey.startLabel }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(15_000)
    })
    // The question appears in the transcript bubble and repeats once more as
    // the screen-reader-only legend of the choice group.
    expect(within(log()).getAllByText(survey.questions[0].question).length).toBeGreaterThan(1)
    for (const choice of survey.questions[0].choices) {
      expect(screen.getByRole('button', { name: choice.label })).toBeVisible()
    }
  })
})
