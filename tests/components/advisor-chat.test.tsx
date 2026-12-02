import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AdvisorChat } from '@/components/survey/AdvisorChat'
import { getContent } from '@/lib/i18n'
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
    />,
  )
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

    // The polite status region announces the result once.
    expect(screen.getByRole('status')).toHaveTextContent(survey.results.audit.headline)

    // Starting over resets the conversation to the greeting.
    await user.click(screen.getByRole('button', { name: survey.restartLabel }))
    expect(screen.getByRole('button', { name: survey.startLabel })).toBeVisible()
    expect(within(log()).queryByText(survey.results.audit.headline)).not.toBeInTheDocument()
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
