'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { formspreeEndpoint, siteEmail } from '@/lib/site'
import { track } from '@/lib/analytics'
import type { Locale } from '@/lib/i18n/types'

interface FormLabels {
  name: string
  email: string
  company: string
  country: string
  message: string
  messagePlaceholder: string
  consent: string
  consentLink: string
  submit: string
  submitting: string
  required: string
  invalidEmail: string
  shortMessage: string
  serverError: string
  emailFallback: string
  privacyNote: string
}

interface FormState {
  name: string
  email: string
  company: string
  country: string
  message: string
  consent: boolean
}

type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>

export function ContactForm({
  locale,
  labels,
  privacyHref,
  thankYouPath,
}: {
  locale: Locale
  labels: FormLabels
  privacyHref: string
  thankYouPath: string
}) {
  const [values, setValues] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    country: '',
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key as keyof Errors]) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
    if (serverError) setServerError('')
  }

  function validate(): Errors {
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = labels.required
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = labels.invalidEmail
    }
    if (values.message.trim().length < 20) next.message = labels.shortMessage
    if (!values.consent) next.consent = labels.required
    return next
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    setStatus('submitting')
    setServerError('')

    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('email', values.email)
    formData.append('company', values.company)
    formData.append('country', values.country)
    formData.append('message', values.message)
    formData.append('locale', locale)
    formData.append('_subject', `Website enquiry (${locale.toUpperCase()})`)
    formData.append('_gotcha', '')
    formData.append(
      '_next',
      new URL(thankYouPath, window.location.origin).toString(),
    )

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })

      if (!response.ok) {
        let message = labels.serverError
        try {
          const payload = (await response.json()) as { error?: string }
          if (payload?.error) message = `${message} (${payload.error})`
        } catch {
          // Keep the localized fallback message.
        }
        throw new Error(message)
      }

      track('contact_submit', { locale })
      window.location.assign(thankYouPath)
    } catch (error) {
      setStatus('error')
      setServerError(
        error instanceof Error && error.message.startsWith(labels.serverError)
          ? error.message
          : labels.serverError,
      )
      track('contact_error', { locale })
    }
  }

  const busy = status === 'submitting'
  const errorId = (field: string) => `contact-${field}-error`

  return (
    <form id="contact-form" onSubmit={onSubmit} noValidate className="space-y-5">
      {Object.keys(errors).length > 0 ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{labels.required}</span>
        </div>
      ) : null}

      {status === 'error' ? (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <p>{serverError}</p>
          <a
            href={`mailto:${siteEmail}`}
            className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
          >
            {labels.emailFallback}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            {labels.name} <span className="text-accent-dark">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            className={`field ${errors.name ? 'field-error' : ''}`}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId('name') : undefined}
            placeholder={labels.name}
          />
          {errors.name ? (
            <p id={errorId('name')} className="mt-1.5 text-xs text-red-700">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">
            {labels.email} <span className="text-accent-dark">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            className={`field ${errors.email ? 'field-error' : ''}`}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId('email') : undefined}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id={errorId('email')} className="mt-1.5 text-xs text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-company" className="field-label">
            {labels.company}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update('company', event.target.value)}
            className="field"
            placeholder={labels.company}
          />
        </div>

        <div>
          <label htmlFor="contact-country" className="field-label">
            {labels.country}
          </label>
          <input
            id="contact-country"
            name="country"
            type="text"
            autoComplete="country-name"
            value={values.country}
            onChange={(event) => update('country', event.target.value)}
            className="field"
            placeholder={labels.country}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="field-label">
          {labels.message} <span className="text-accent-dark">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          className={`field resize-y ${errors.message ? 'field-error' : ''}`}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? errorId('message') : undefined}
          placeholder={labels.messagePlaceholder}
        />
        {errors.message ? (
          <p id={errorId('message')} className="mt-1.5 text-xs text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-consent"
          className="flex items-start gap-3 text-sm text-slate"
        >
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update('consent', event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? errorId('consent') : undefined}
          />
          <span>
            {labels.consent}{' '}
            <Link
              href={privacyHref}
              className="font-medium text-accent-dark underline"
            >
              {labels.consentLink}
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id={errorId('consent')} className="mt-1.5 text-xs text-red-700">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <button
        type="submit"
        disabled={busy}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
        data-track="contact_submit_button"
      >
        {busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {labels.submitting}
          </>
        ) : (
          <>
            {labels.submit}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deep" aria-hidden="true" />
        {labels.privacyNote}
      </p>
    </form>
  )
}
