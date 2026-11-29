'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'
import type { Locale } from '@/lib/i18n/types'

export function EventTracker({ locale }: { locale: Locale }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element)) return
      const element = target.closest<HTMLElement>('[data-track]')
      if (!element) return
      const name = element.dataset.track
      if (!name) return
      track(name, {
        locale,
        value: element.dataset.trackValue ?? '',
      })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [locale])

  return null
}
