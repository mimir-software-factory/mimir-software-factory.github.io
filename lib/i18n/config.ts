import type { Locale, LocaleConfig } from './types'

export const locales: Locale[] = ['en', 'pt', 'es']
export const defaultLocale: Locale = 'en'

export const localeConfig: Record<Locale, LocaleConfig> = {
  en: {
    label: 'English',
    short: 'EN',
    htmlLang: 'en-AU',
    ogLocale: 'en_AU',
    dateLocale: 'en-AU',
  },
  pt: {
    label: 'Português',
    short: 'PT',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    dateLocale: 'pt-BR',
  },
  es: {
    label: 'Español',
    short: 'ES',
    htmlLang: 'es-419',
    ogLocale: 'es_LA',
    dateLocale: 'es-419',
  },
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}
