import { en } from './dictionaries/en'
import { pt } from './dictionaries/pt'
import { es } from './dictionaries/es'
import type { Locale, SiteContent } from './types'

export const dictionaries: Record<Locale, SiteContent> = { en, pt, es }

export function getContent(locale: Locale): SiteContent {
  return dictionaries[locale]
}

export * from './config'
export * from './routes'
export * from './types'
