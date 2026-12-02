'use client'

import { useEffect } from 'react'

/**
 * Site-wide scroll reveal controller.
 *
 * Static grids opt in with a `data-reveal-group` attribute. After hydration
 * (never during SSR) the controller arms a hidden state on the root element
 * and reveals each item once as it crosses the reveal line: a line that sits
 * inside the reader's eye zone, about 12% above the viewport bottom, so the
 * entrance is actually seen rather than finishing off-screen at the edge.
 *
 * Reveals are guaranteed by three independent mechanisms, so content that
 * has been scrolled to always shows, whatever the engine:
 *
 * - Content intersecting the viewport when the controller arms is revealed
 *   in the same style recalculation as the hidden state itself: no blink,
 *   no wait, no blank slivers at the bottom of the first screen.
 * - The IntersectionObserver reveals items crossing the reveal line, in
 *   batched cascades, using pixel margins computed from the live viewport
 *   (percentage margins are not reliable in every engine).
 * - A low-frequency watchdog reveals any not-yet-revealed item whose
 *   visible portion is deeper than the sliver band below the reveal line.
 *   It never preempts a designed entrance (those items already carry
 *   in-view), it leaves the intentional preview sliver at the screen edge
 *   alone, and it makes "scrolled to but never shown" impossible even if
 *   the observer itself fails in some engine.
 *
 * Instant jumps (a single scroll event covering more than half the
 * viewport: End, Home, PageDown, anchors, scroll restoration) and resizes
 * schedule an immediate rescue of everything resting on screen. A human
 * scrolling with wheel notches and reading pauses never triggers it,
 * because those entrances belong to the reveal line, where the eye is.
 *
 * Every failure mode still degrades to fully visible content: reduced-motion
 * visitors, browsers without IntersectionObserver and any script failure
 * before arming all leave the page exactly as the server rendered it.
 */

const GROUP_SELECTOR = '[data-reveal-group]'
const ITEM_STAGGER_MS = 90
const MAX_DELAY_MS = 700
/** The reveal line sits 12% above the viewport bottom so entrances play out
 * where the eye already is. Held in pixels because percentage root margins
 * are not reliable in every engine. */
const LINE_INSET_RATIO = 0.12
/** Content behind the sticky header is not considered visible. */
const VIEWPORT_TOP_PX = 80
/** Long enough for the slowest entrance (delay cap plus duration) to settle
 * before the element is handed back for hover behaviour. */
const SETTLE_MS = 1_800
const RESCUE_DELAY_MS = 200
/** A single scroll event covering more than half the viewport is an instant
 * jump, not a human scroll; only those arm the rescue sweep. */
const JUMP_RATIO = 0.5
/** The watchdog runs once per second and reveals anything shown deeper than
 * the preview sliver band. It is a safety net behind the observer. */
const WATCHDOG_INTERVAL_MS = 1_000

interface Armed {
  lineInsetPx: number
  observer: IntersectionObserver
}

export function ScrollMotion() {
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const groups = Array.from(document.querySelectorAll<HTMLElement>(GROUP_SELECTOR))
    if (groups.length === 0) return

    const remaining = new Set<Element>()
    const items: Element[] = []
    for (const group of groups) {
      for (const child of group.children) {
        items.push(child)
        remaining.add(child)
      }
    }

    const settleTimers: number[] = []

    function reveal(item: Element, delayMs: number) {
      if (!remaining.delete(item)) return
      const element = item as HTMLElement
      element.classList.add('in-view')
      if (delayMs > 0) {
        element.style.transitionDelay = `${delayMs}ms`
        settleTimers.push(
          window.setTimeout(() => {
            element.style.removeProperty('transition-delay')
          }, SETTLE_MS),
        )
      }
    }

    function isVisible(item: Element) {
      const rect = item.getBoundingClientRect()
      return rect.top < window.innerHeight && rect.bottom > VIEWPORT_TOP_PX
    }

    /** Visible by more than the preview sliver band below the reveal line. */
    function isShown(item: Element, lineInsetPx: number) {
      const rect = item.getBoundingClientRect()
      const visiblePx = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, VIEWPORT_TOP_PX)
      return visiblePx > lineInsetPx
    }

    // Content intersecting the viewport at arm time is revealed in the same
    // style recalculation as the hidden state: it stays exactly as the
    // server rendered it, with no blink, no wait and no blank sliver at the
    // bottom of the first screen.
    for (const item of items) {
      if (isVisible(item)) reveal(item, 0)
    }

    let armed: Armed | null = null

    function armObserver(): Armed {
      const lineInsetPx = Math.round(window.innerHeight * LINE_INSET_RATIO)
      const observer = new IntersectionObserver(
        (entries) => {
          const batches = new Map<Element, Element[]>()
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const item = entry.target
            observer.unobserve(item)
            if (!remaining.has(item)) continue
            const parent = item.parentElement
            if (!parent) continue
            const batch = batches.get(parent)
            if (batch) {
              batch.push(item)
            } else {
              batches.set(parent, [item])
            }
          }

          // Within each batch, items cascade in visual order; a lone entry
          // (a tall list reached one item at a time) gets no delay at all.
          for (const [, batch] of batches) {
            const order = new Map(
              Array.from(batch[0].parentElement?.children ?? []).map((child, index) => [
                child,
                index,
              ]),
            )
            batch.sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))
            batch.forEach((item, index) =>
              reveal(item, Math.min(index * ITEM_STAGGER_MS, MAX_DELAY_MS)),
            )
          }
        },
        { threshold: 0, rootMargin: `-${VIEWPORT_TOP_PX}px 0px -${lineInsetPx}px 0px` },
      )
      for (const item of remaining) observer.observe(item)
      return { lineInsetPx, observer }
    }

    if (typeof IntersectionObserver === 'undefined') {
      // No observer support at all: everything already visible stays
      // revealed, and the watchdog below is the safety net for the rest.
      root.dataset.motion = 'on'
    } else {
      armed = armObserver()
      root.dataset.motion = 'on'
    }

    // The watchdog: once per second, anything the user can properly see
    // that has not been revealed yet is revealed, whatever went wrong on
    // the design path. Preview slivers below the reveal line are exempt.
    const watchdog = window.setInterval(() => {
      if (remaining.size === 0) return
      const lineInsetPx = armed?.lineInsetPx ?? Math.round(window.innerHeight * LINE_INSET_RATIO)
      for (const item of remaining) {
        if (!isShown(item, lineInsetPx)) continue
        armed?.observer.unobserve(item)
        reveal(item, 0)
      }
    }, WATCHDOG_INTERVAL_MS)

    // The rest guarantee for instant jumps and resizes: whatever way the
    // viewport came to rest, content that is on screen when the dust
    // settles is revealed without waiting further. A resize also rebuilds
    // the observer so its pixel reveal line tracks the new viewport.
    let lastY = window.scrollY
    let rescueTimer: number | null = null

    function rescueVisible() {
      for (const item of remaining) {
        if (!isVisible(item)) continue
        armed?.observer.unobserve(item)
        reveal(item, 0)
      }
    }

    function scheduleRescue() {
      if (rescueTimer !== null) window.clearTimeout(rescueTimer)
      rescueTimer = window.setTimeout(() => {
        rescueTimer = null
        rescueVisible()
      }, RESCUE_DELAY_MS)
    }

    function onScroll() {
      const y = window.scrollY
      const delta = Math.abs(y - lastY)
      lastY = y
      if (delta > window.innerHeight * JUMP_RATIO) scheduleRescue()
    }

    function onResize() {
      if (armed) {
        armed.observer.disconnect()
        armed = armObserver()
      }
      scheduleRescue()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.clearInterval(watchdog)
      if (rescueTimer !== null) window.clearTimeout(rescueTimer)
      for (const timer of settleTimers) window.clearTimeout(timer)
      armed?.observer.disconnect()
      delete root.dataset.motion
      for (const group of groups) {
        for (const item of Array.from(group.children)) {
          item.classList.remove('in-view')
          ;(item as HTMLElement).style.removeProperty('transition-delay')
        }
      }
    }
  }, [])

  return null
}
