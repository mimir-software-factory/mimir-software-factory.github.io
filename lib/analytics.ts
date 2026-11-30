'use client'

declare global {
  interface Window {
    posthog?: {
      capture: (
        event: string,
        properties?: Record<string, string | number | boolean>,
      ) => void
    }
  }
}

export function track(
  event: string,
  props?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return
  window.posthog?.capture(event, props)
}
