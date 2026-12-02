import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { HeaderState } from '@/components/layout/HeaderState'

function mountHeader() {
  const header = document.createElement('header')
  header.id = 'site-header'
  document.body.appendChild(header)
  return header
}

function stubScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', { value, configurable: true, writable: true })
}

afterEach(() => {
  cleanup()
  stubScrollY(0)
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

describe('HeaderState', () => {
  it('does nothing when the header is absent', () => {
    render(<HeaderState />)
    expect(document.getElementById('site-header')).toBeNull()
  })

  it('marks the header unscrolled on mount', () => {
    const header = mountHeader()
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      fn(0)
      return 1
    })
    render(<HeaderState />)

    expect(header.dataset.scrolled).toBe('false')
  })

  it('toggles the scrolled state through the scroll listener', () => {
    const header = mountHeader()
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      fn(0)
      return 1
    })
    vi.stubGlobal('cancelAnimationFrame', () => {})
    render(<HeaderState />)

    stubScrollY(400)
    window.dispatchEvent(new Event('scroll'))
    expect(header.dataset.scrolled).toBe('true')

    stubScrollY(0)
    window.dispatchEvent(new Event('scroll'))
    expect(header.dataset.scrolled).toBe('false')
  })

  it('coalesces bursts of scroll events into one frame', () => {
    const header = mountHeader()
    const scheduled = { fn: null as FrameRequestCallback | null }
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      scheduled.fn = fn
      return 1
    })
    render(<HeaderState />)

    stubScrollY(400)
    window.dispatchEvent(new Event('scroll'))
    // The state only settles when the scheduled frame runs.
    expect(header.dataset.scrolled).toBe('false')
    window.dispatchEvent(new Event('scroll'))
    expect(header.dataset.scrolled).toBe('false')

    scheduled.fn?.(0)
    expect(header.dataset.scrolled).toBe('true')
  })

  it('updates synchronously when requestAnimationFrame is unavailable', () => {
    const header = mountHeader()
    vi.stubGlobal('requestAnimationFrame', undefined)
    render(<HeaderState />)

    stubScrollY(400)
    window.dispatchEvent(new Event('scroll'))
    expect(header.dataset.scrolled).toBe('true')
  })

  it('cancels a pending frame on unmount', () => {
    const header = mountHeader()
    const scheduled = { fn: null as FrameRequestCallback | null }
    const cancel = vi.fn()
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      scheduled.fn = fn
      return 7
    })
    vi.stubGlobal('cancelAnimationFrame', cancel)
    const { unmount } = render(<HeaderState />)

    stubScrollY(400)
    window.dispatchEvent(new Event('scroll'))
    unmount()

    expect(cancel).toHaveBeenCalledWith(7)
    expect(header.getAttribute('data-scrolled')).toBeNull()
  })

  it('clears the state on unmount', () => {
    const header = mountHeader()
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      fn(0)
      return 1
    })
    vi.stubGlobal('cancelAnimationFrame', undefined)
    const { unmount } = render(<HeaderState />)

    unmount()
    expect(header.getAttribute('data-scrolled')).toBeNull()
  })
})
