'use client'

import { useEffect } from 'react'

const SCROLL_THRESHOLD_PX = 24

/**
 * Toggles a `data-scrolled` state on the site header so CSS can lift it off
 * the page once the visitor scrolls: a hairline edge, a soft shadow and a
 * crisper background. The header's height never changes, so content below
 * never reflows, and the state is informational rather than decorative, so
 * it applies (instantly) for reduced-motion visitors too.
 */
export function HeaderState() {
  useEffect(() => {
    const header = document.getElementById('site-header')
    if (!header) return

    const hasRaf = typeof window.requestAnimationFrame === 'function'
    let scheduled = false
    let frame: number | null = null

    const apply = () => {
      scheduled = false
      frame = null
      header.dataset.scrolled = window.scrollY > SCROLL_THRESHOLD_PX ? 'true' : 'false'
    }

    const onScroll = () => {
      if (scheduled) return
      scheduled = true
      if (hasRaf) {
        frame = window.requestAnimationFrame(apply)
      } else {
        apply()
        frame = null
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame !== null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(frame)
      }
      delete header.dataset.scrolled
    }
  }, [])

  return null
}
