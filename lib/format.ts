import { localeConfig } from './i18n/config'
import type { Locale } from './i18n/types'

export function formatDate(date: string, locale: Locale): string {
  const value = new Date(`${date}T12:00:00Z`)
  return new Intl.DateTimeFormat(localeConfig[locale].dateLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(value)
}
