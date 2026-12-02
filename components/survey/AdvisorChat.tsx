'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent as ReactFormEvent, MouseEvent as ReactMouseEvent } from 'react'
import { ArrowRight, ArrowUpRight, Bot, Check, RotateCcw, Send } from 'lucide-react'
import { track } from '@/lib/analytics'
import { formspreeEndpoint } from '@/lib/site'
import { recommend, type SurveyAnswer } from '@/lib/survey'
import type {
  Locale,
  SurveyChoice,
  SurveyContent,
  SurveyOutcomeKey,
  SurveyQuestion,
} from '@/lib/i18n/types'

type Message =
  | { kind: 'bot'; id: string; text: string }
  | { kind: 'user'; id: string; text: string }

interface AdvisorChatProps {
  locale: Locale
  survey: SurveyContent
  links: Record<SurveyOutcomeKey, string>
  contactHref: string
  servicesHref: string
  privacyHref: string
}

const DOTS_MIN_MS = 550
const DOTS_JITTER_MS = 350
const TYPE_MIN_MS = 24
const TYPE_JITTER_MS = 26
const SETTLE_MS = 140
const FAST_TYPE_PROBABILITY = 0.28
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NAME_MIN_LENGTH = 2

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function activatedByKeyboard(element: HTMLElement | null) {
  if (!element || typeof element.matches !== 'function') return false
  try {
    return element.matches(':focus-visible')
  } catch {
    return false
  }
}

export function AdvisorChat({
  locale,
  survey,
  links,
  contactHref,
  servicesHref,
  privacyHref,
}: AdvisorChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [typing, setTyping] = useState<{ id: string; text: string; revealed: number } | null>(
    null,
  )
  const [dots, setDots] = useState(false)
  const [status, setStatus] = useState('')
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(-1)
  const [finished, setFinished] = useState(false)
  const [outcome, setOutcome] = useState<SurveyOutcomeKey | null>(null)
  const [emailPhase, setEmailPhase] = useState<'idle' | 'asking' | 'sending' | 'done' | 'skipped'>(
    'idle',
  )
  const [nameValue, setNameValue] = useState('')
  const [nameError, setNameError] = useState('')
  const [emailValue, setEmailValue] = useState('')
  const [emailError, setEmailError] = useState('')

  const rootRef = useRef<HTMLDivElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const firstChoiceRef = useRef<HTMLButtonElement | null>(null)
  const ctaRef = useRef<HTMLAnchorElement | null>(null)
  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)
  const timersRef = useRef<number[]>([])
  const typingRef = useRef<{ id: string; text: string; revealed: number } | null>(null)
  const answersRef = useRef<SurveyAnswer[]>([])
  const doneRef = useRef<(() => void) | null>(null)
  const beganRef = useRef(false)
  const lockRef = useRef(false)
  const keyboardRef = useRef(false)

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }, [])

  const later = useCallback((fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms))
  }, [])

  const typeTick = useCallback(
    function tick() {
      const current = typingRef.current
      if (!current) return
      const add = Math.random() < FAST_TYPE_PROBABILITY ? 2 : 1
      current.revealed = Math.min(current.text.length, current.revealed + add)
      setTyping({ ...current })

      if (current.revealed >= current.text.length) {
        const completed = current
        typingRef.current = null
        later(() => {
          setTyping(null)
          setMessages((all) => [
            ...all,
            { kind: 'bot', id: completed.id, text: completed.text },
          ])
          setStatus(completed.text)
          const done = doneRef.current
          doneRef.current = null
          done?.()
        }, SETTLE_MS)
        return
      }

      later(tick, TYPE_MIN_MS + Math.random() * TYPE_JITTER_MS)
    },
    [later],
  )

  /**
   * Appends a bot message: thinking dots, then a character-by-character
   * reveal for motion users, or the full text immediately when the visitor
   * prefers reduced motion. The animated text is decoration only; the
   * completed sentence is announced once through the polite status region.
   */
  const showBot = useCallback(
    (id: string, text: string, onDone: () => void) => {
      if (prefersReducedMotion()) {
        setMessages((current) => [...current, { kind: 'bot', id, text }])
        setStatus(text)
        onDone()
        return
      }

      doneRef.current = onDone
      setDots(true)
      later(() => {
        setDots(false)
        typingRef.current = { id, text, revealed: 0 }
        setTyping({ id, text, revealed: 0 })
        typeTick()
      }, DOTS_MIN_MS + Math.random() * DOTS_JITTER_MS)
    },
    [later, typeTick],
  )

  const beginQuestion = useCallback(
    (index: number) => {
      setStep(index)
      const question = survey.questions[index]
      if (!question) return
      showBot(`question-${question.id}`, question.question, () => {
        lockRef.current = false
      })
    },
    [showBot, survey.questions],
  )

  // Begin the conversation the first time the panel enters the viewport.
  useEffect(() => {
    const root = rootRef.current
    if (!root || beganRef.current) return

    function begin() {
      if (beganRef.current) return
      beganRef.current = true
      showBot('greeting', survey.greeting, () => {})
    }

    if (typeof IntersectionObserver === 'undefined') {
      begin()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          begin()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [showBot, survey.greeting])

  useEffect(() => () => clearTimers(), [clearTimers])

  // Keep the latest turn in view as the transcript grows.
  useEffect(() => {
    const log = logRef.current
    if (!log) return
    log.scrollTop = log.scrollHeight
  }, [messages, typing, dots, finished])

  const totalQuestions = survey.questions.length
  const question =
    started && !finished && step >= 0 && step < totalQuestions
      ? survey.questions[step]
      : null
  const awaitingAnswer = question !== null && !dots && typing === null
  const greetingReady = messages.some((message) => message.id === 'greeting')

  // Keyboard users keep their place in the conversation: the next set of
  // controls receives focus after each turn.
  useEffect(() => {
    if (!keyboardRef.current) return
    if (finished) {
      ctaRef.current?.focus()
      keyboardRef.current = false
      return
    }
    if (awaitingAnswer) {
      firstChoiceRef.current?.focus()
      keyboardRef.current = false
    }
  }, [finished, awaitingAnswer])

  // The name field receives focus the moment the email step appears: the
  // visitor has just answered the last question and is in the flow.
  useEffect(() => {
    if (emailPhase === 'asking') nameRef.current?.focus()
  }, [emailPhase])

  function handleStart(event: ReactMouseEvent<HTMLButtonElement>) {
    if (lockRef.current || !greetingReady) return
    lockRef.current = true
    keyboardRef.current = activatedByKeyboard(event.currentTarget)
    setStarted(true)
    beginQuestion(0)
  }

  function handleAnswer(
    question: SurveyQuestion,
    choice: SurveyChoice,
    event: ReactMouseEvent<HTMLButtonElement>,
  ) {
    if (lockRef.current) return
    lockRef.current = true
    keyboardRef.current = activatedByKeyboard(event.currentTarget)

    answersRef.current = [
      ...answersRef.current,
      { questionId: question.id, choiceId: choice.id },
    ]
    setMessages((current) => [
      ...current,
      { kind: 'user', id: `answer-${question.id}`, text: choice.label },
    ])

    const nextStep = step + 1
    if (nextStep < totalQuestions) {
      beginQuestion(nextStep)
      return
    }

    const result = recommend(answersRef.current)
    const headline = survey.results[result.key].headline
    setOutcome(result.key)
    track('survey_result', { locale, outcome: result.key })
    showBot('result-intro', survey.resultIntro, () => {
      lockRef.current = false
      setFinished(true)
      setStatus(headline)
      showBot('email-question', survey.email.question, () => {
        setEmailPhase('asking')
      })
    })
  }

  function handleRestart() {
    clearTimers()
    lockRef.current = false
    typingRef.current = null
    doneRef.current = null
    answersRef.current = []
    setTyping(null)
    setDots(false)
    setMessages([{ kind: 'bot', id: 'greeting', text: survey.greeting }])
    setStarted(false)
    setStep(-1)
    setFinished(false)
    setOutcome(null)
    setEmailPhase('idle')
    setNameValue('')
    setNameError('')
    setEmailValue('')
    setEmailError('')
    setStatus(survey.greeting)
  }

  /**
   * Final step: the visitor can leave a name and email so the team receives
   * the full recommendation by email (through the same Formspree endpoint
   * the contact form uses) and can follow up. Both fields are validated
   * before anything is sent.
   */
  async function handleEmailSubmit(event: ReactFormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (emailPhase !== 'asking') return

    const name = nameValue.trim()
    const email = emailValue.trim()

    const nextNameError = name.length < NAME_MIN_LENGTH ? survey.email.nameRequiredLabel : ''
    const nextEmailError = EMAIL_PATTERN.test(email) ? '' : survey.email.invalidLabel
    setNameError(nextNameError)
    setEmailError(nextEmailError)

    if (nextNameError) {
      nameRef.current?.focus()
      return
    }
    if (nextEmailError) {
      emailRef.current?.focus()
      return
    }

    const key = outcome ?? 'audit'
    const headline = survey.results[key].headline
    track('survey_email_submit', { locale, outcome: key })
    setEmailPhase('sending')

    const answers = answersRef.current
      .map(({ questionId, choiceId }) => {
        const question = survey.questions.find((item) => item.id === questionId)
        const choice = question?.choices.find((item) => item.id === choiceId)
        return question && choice ? `${question.question} ${choice.label}` : questionId
      })
      .join('\n')

    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('locale', locale)
    formData.append('_subject', `Advisor survey (${locale.toUpperCase()}): ${headline}`)
    formData.append('_gotcha', '')
    formData.append('Recommendation', `${headline} (${key})`)
    formData.append('Answers', answers)

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      if (!response.ok) throw new Error('advisor email request failed')

      track('survey_email_sent', { locale, outcome: key })
      setMessages((current) => [
        ...current,
        { kind: 'user', id: 'email-address', text: `${name} · ${email}` },
      ])
      setEmailPhase('done')
      showBot('email-done', survey.email.doneMessage, () => {})
    } catch {
      track('survey_email_error', { locale, outcome: key })
      setEmailPhase('asking')
      setEmailError(survey.email.errorMessage)
    }
  }

  function handleEmailSkip() {
    if (emailPhase !== 'asking') return
    track('survey_email_skip', { locale, outcome: outcome ?? 'audit' })
    setMessages((current) => [
      ...current,
      { kind: 'user', id: 'email-skip', text: survey.email.skipLabel },
    ])
    setEmailPhase('skipped')
    showBot('email-skipped', survey.email.skippedMessage, () => {})
  }

  const botMark = (
    <span
      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-light/30 bg-accent/15 text-accent-light"
      aria-hidden="true"
    >
      <Bot className="h-3.5 w-3.5" />
    </span>
  )

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden rounded-2xl border border-line bg-ink text-bone shadow-[0_24px_60px_rgb(11_18_32/0.16)]"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-accent" aria-hidden="true" />

      <div className="flex items-center gap-3.5 border-b border-bone/10 px-5 py-4">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent-light/30 bg-accent/15 text-accent-light"
          aria-hidden="true"
        >
          <Bot className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-bone">{survey.advisorName}</p>
          <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/60">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {survey.statusLabel}
          </p>
        </div>
        {started && !finished && !outcome ? (
          <p className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/60">
            {survey.questionLabel} {step + 1} {survey.questionOfLabel} {totalQuestions}
          </p>
        ) : null}
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="off"
        aria-label={survey.transcriptLabel}
        aria-busy={dots || typing !== null ? 'true' : 'false'}
        className="advisor-log h-[24rem] overflow-y-auto px-5 py-6 sm:h-[32rem]"
      >
        <div className="flex flex-col gap-4">
          {messages.map((message) =>
            message.kind === 'bot' ? (
              <div key={message.id} className="flex items-start gap-3">
                {botMark}
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-bone/12 bg-bone/[0.05] px-4 py-3 text-sm leading-relaxed text-bone/85">
                  <span className="sr-only">{survey.botLabel}: </span>
                  {message.text}
                </div>
              </div>
            ) : (
              <div key={message.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-accent/40 bg-accent/15 px-4 py-3 text-sm font-medium leading-relaxed text-bone">
                  <span className="sr-only">{survey.userLabel}: </span>
                  {message.text}
                </div>
              </div>
            ),
          )}

          {dots ? (
            <div className="flex items-start gap-3">
              {botMark}
              <div className="rounded-2xl rounded-tl-sm border border-bone/12 bg-bone/[0.05] px-4 py-3.5">
                <span className="sr-only">{survey.typingLabel}</span>
                <span className="typing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>
          ) : null}

          {typing ? (
            <div className="flex items-start gap-3">
              {botMark}
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-bone/12 bg-bone/[0.05] px-4 py-3 text-sm leading-relaxed text-bone/85">
                <span aria-hidden="true">
                  {typing.text.slice(0, typing.revealed)}
                  <span className="typing-caret" />
                </span>
              </div>
            </div>
          ) : null}

          {finished && outcome ? (
            <div className="rounded-2xl border border-accent/30 bg-bone/[0.04] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-light">
                {survey.resultEyebrow}
              </p>
              <h3 className="mt-3 font-display text-xl text-bone">
                {survey.results[outcome].headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/80">
                {survey.results[outcome].reason}
              </p>
              <ul className="mt-4 space-y-2.5">
                {survey.results[outcome].bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-bone/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-light"
                      aria-hidden="true"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/60">
                {survey.results[outcome].meta}
              </p>
              <div className="mt-5">
                <a
                  ref={ctaRef}
                  href={links[outcome]}
                  data-track="survey_result_cta"
                  data-track-value={outcome}
                  className="btn btn-primary text-sm"
                >
                  <span>{survey.results[outcome].cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-bone/10 pt-4 sm:flex-row sm:gap-5">
                <a
                  href={contactHref}
                  data-track="survey_result_contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light hover:text-bone"
                >
                  {survey.discussLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={servicesHref}
                  data-track="survey_result_services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light hover:text-bone"
                >
                  {survey.exploreAllLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : null}

          {emailPhase === 'asking' || emailPhase === 'sending' ? (
            <div className="pl-10">
              <form onSubmit={handleEmailSubmit} noValidate className="flex flex-col gap-3">
                <div>
                  <label htmlFor="advisor-name" className="sr-only">
                    {survey.email.nameInputLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="advisor-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={nameValue}
                    onChange={(event) => {
                      setNameValue(event.target.value)
                      if (nameError) setNameError('')
                    }}
                    placeholder={survey.email.namePlaceholder}
                    disabled={emailPhase === 'sending'}
                    aria-invalid={nameError ? true : undefined}
                    className={`w-full rounded-xl border bg-bone/[0.04] px-4 py-3 text-sm leading-relaxed text-bone transition-colors placeholder:text-bone/35 focus:outline-none disabled:opacity-60 ${
                      nameError ? 'border-red-400/60' : 'border-bone/15 focus:border-accent/70'
                    }`}
                  />
                  {nameError ? (
                    <p role="alert" className="mt-2 text-xs leading-relaxed text-red-300">
                      {nameError}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <label htmlFor="advisor-email" className="sr-only">
                      {survey.email.inputLabel}
                    </label>
                    <input
                      ref={emailRef}
                      id="advisor-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={emailValue}
                      onChange={(event) => {
                        setEmailValue(event.target.value)
                        if (emailError) setEmailError('')
                      }}
                      placeholder={survey.email.placeholder}
                      disabled={emailPhase === 'sending'}
                      aria-invalid={emailError ? true : undefined}
                      className={`w-full rounded-xl border bg-bone/[0.04] px-4 py-3 text-sm leading-relaxed text-bone transition-colors placeholder:text-bone/35 focus:outline-none disabled:opacity-60 ${
                        emailError ? 'border-red-400/60' : 'border-bone/15 focus:border-accent/70'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={emailPhase === 'sending'}
                    className="btn btn-primary shrink-0 text-sm"
                  >
                    <span>
                      {emailPhase === 'sending'
                        ? survey.email.pendingLabel
                        : survey.email.sendLabel}
                    </span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {emailError ? (
                  <p role="alert" className="text-xs leading-relaxed text-red-300">
                    {emailError}
                  </p>
                ) : null}

                <p className="text-xs leading-relaxed text-bone/50">
                  {survey.email.privacyNote}{' '}
                  <a
                    href={privacyHref}
                    className="font-semibold text-accent-light underline underline-offset-2 hover:text-bone"
                  >
                    {survey.email.privacyLinkLabel}
                  </a>
                </p>

                <button
                  type="button"
                  onClick={handleEmailSkip}
                  className="self-start text-xs font-semibold text-bone/60 underline underline-offset-2 transition-colors hover:text-bone"
                >
                  {survey.email.skipLabel}
                </button>
              </form>
            </div>
          ) : null}

          {greetingReady && !started && !dots && typing === null ? (
            <div className="pl-10">
              <button
                type="button"
                onClick={handleStart}
                data-track="survey_start"
                className="btn btn-primary w-full sm:w-auto"
              >
                <span>{survey.startLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {awaitingAnswer && question ? (
            <fieldset className="min-w-0 pl-10">
              <legend className="sr-only">{question.question}</legend>
              <div className="grid gap-2.5">
                {question.choices.map((choice, index) => (
                  <button
                    key={choice.id}
                    type="button"
                    ref={index === 0 ? firstChoiceRef : undefined}
                    onClick={(event) => handleAnswer(question, choice, event)}
                    data-track="survey_answer"
                    data-track-value={`${question.id}:${choice.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-bone/15 bg-bone/[0.04] px-4 py-3 text-left text-sm leading-relaxed text-bone/85 transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-bone"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light/50 transition-colors duration-200 group-hover:bg-accent-light"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">{choice.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {finished ? (
            <div className="flex">
              <button
                type="button"
                onClick={handleRestart}
                data-track="survey_restart"
                className="btn btn-secondary text-sm text-bone"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{survey.restartLabel}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {status}
      </div>
    </div>
  )
}
