import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { ScrollMotion } from '@/components/motion/ScrollMotion'

class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = []
  callback: IntersectionObserverCallback
  options: IntersectionObserverInit | undefined
  observed: Element[] = []
  unobserved: Element[] = []
  disconnected = false

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback
    this.options = options
    FakeIntersectionObserver.instances.push(this)
  }

  observe(target: Element) {
    this.observed.push(target)
  }

  unobserve(target: Element) {
    this.unobserved.push(target)
  }

  disconnect() {
    this.disconnected = true
  }
}

function deliver(observer: FakeIntersectionObserver, targets: Element[], intersecting = true) {
  observer.callback(
    targets.map(
      (target) => ({ target, isIntersecting: intersecting }) as IntersectionObserverEntry,
    ),
    observer as unknown as IntersectionObserver,
  )
}

function stubRect(element: Element, top: number, bottom: number) {
  element.getBoundingClientRect = () =>
    ({ top, bottom }) as DOMRect
}

function mountGroup(children = 4) {
  const group = document.createElement('div')
  group.setAttribute('data-reveal-group', '')
  for (let i = 0; i < children; i += 1) {
    group.appendChild(document.createElement('div'))
  }
  document.body.appendChild(group)
  return group
}

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  FakeIntersectionObserver.instances = []
  document.documentElement.removeAttribute('data-motion')
  document.body.replaceChildren()
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true })
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('ScrollMotion', () => {
  it('leaves the page untouched when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined)
    mountGroup()
    render(<ScrollMotion />)

    expect(document.documentElement.getAttribute('data-motion')).toBeNull()
  })

  it('leaves the page untouched for reduced-motion visitors', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
    mountGroup()
    render(<ScrollMotion />)

    expect(document.documentElement.getAttribute('data-motion')).toBeNull()
    expect(FakeIntersectionObserver.instances).toHaveLength(0)
    const first = document.querySelector('[data-reveal-group] > *') as HTMLElement
    expect(first.classList.contains('in-view')).toBe(false)
  })

  it('arms the watchdog when IntersectionObserver is unavailable', async () => {
    // jsdom has no IntersectionObserver by default: the page still arms and
    // the watchdog becomes the reveal mechanism, so content the user can
    // properly see is never left hidden.
    vi.useFakeTimers()
    const group = mountGroup(2)
    stubRect(group.children[1], 100, 200)
    render(<ScrollMotion />)

    expect(document.documentElement.dataset.motion).toBe('on')

    await vi.advanceTimersByTimeAsync(1_000)
    expect(group.children[1].classList.contains('in-view')).toBe(true)
    // Below the fold: still waiting for a real scrolling position.
    expect(group.children[0].classList.contains('in-view')).toBe(false)
  })

  it('does nothing when no reveal groups exist', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    render(<ScrollMotion />)

    expect(document.documentElement.getAttribute('data-motion')).toBeNull()
    expect(FakeIntersectionObserver.instances).toHaveLength(0)
  })

  it('reveals every item intersecting the viewport at arm time, with no blank slivers', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(3)
    // jsdom's viewport is 768px tall. Two items rest inside it, one of them
    // only peeking at the bottom edge: all of them are revealed instantly,
    // so the first screen never shows an invisible strip.
    stubRect(group.children[0], 100, 200)
    stubRect(group.children[1], 300, 400)
    stubRect(group.children[2], 700, 850)
    render(<ScrollMotion />)

    expect(document.documentElement.dataset.motion).toBe('on')
    expect(group.children[0].classList.contains('in-view')).toBe(true)
    expect(group.children[1].classList.contains('in-view')).toBe(true)
    expect(group.children[2].classList.contains('in-view')).toBe(true)

    // Pre-revealed items carry no delay and are not even observed.
    expect((group.children[0] as HTMLElement).style.transitionDelay).toBe('')
    expect(FakeIntersectionObserver.instances[0].observed).toEqual([])
  })

  it('observes everything below the fold and assigns no delays until reveal', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(3)
    render(<ScrollMotion />)

    expect(FakeIntersectionObserver.instances[0].observed).toHaveLength(3)
    for (const child of Array.from(group.children) as HTMLElement[]) {
      expect(child.classList.contains('in-view')).toBe(false)
      expect(child.style.transitionDelay).toBe('')
    }
  })

  it('staggers batch reveals in visual order', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(4)
    render(<ScrollMotion />)

    // Delivered out of order: the callback must sort by DOM position.
    const observer = FakeIntersectionObserver.instances[0]
    deliver(observer, [group.children[2], group.children[0], group.children[1]])

    const first = group.children[0] as HTMLElement
    const second = group.children[1] as HTMLElement
    const third = group.children[2] as HTMLElement
    const fourth = group.children[3] as HTMLElement
    expect(first.classList.contains('in-view')).toBe(true)
    expect(first.style.transitionDelay).toBe('')
    expect(second.style.transitionDelay).toBe('90ms')
    expect(third.style.transitionDelay).toBe('180ms')
    expect(fourth.classList.contains('in-view')).toBe(false)
    expect(observer.unobserved).toContain(first)
  })

  it('caps the stagger on long batches', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(12)
    render(<ScrollMotion />)

    const observer = FakeIntersectionObserver.instances[0]
    deliver(observer, Array.from(group.children))
    expect((group.children[11] as HTMLElement).style.transitionDelay).toBe('700ms')
  })

  it('starts lone entries immediately', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(4)
    render(<ScrollMotion />)

    // A tall list reached one item at a time: no position-based delay.
    deliver(FakeIntersectionObserver.instances[0], [group.children[3]])
    const item = group.children[3] as HTMLElement
    expect(item.classList.contains('in-view')).toBe(true)
    expect(item.style.transitionDelay).toBe('')
  })

  it('hands the element back once the entrance settles', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    deliver(FakeIntersectionObserver.instances[0], [group.children[0], group.children[1]])
    expect((group.children[1] as HTMLElement).style.transitionDelay).toBe('90ms')

    await vi.advanceTimersByTimeAsync(1_800)
    expect((group.children[1] as HTMLElement).style.transitionDelay).toBe('')
    expect((group.children[0] as HTMLElement).style.transitionDelay).toBe('')
  })

  it('rescues resting content after an instant jump, never during reading', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    // An instant jump lands an unrevealed item on screen mid-viewport.
    stubRect(group.children[1], 100, 200)
    Object.defineProperty(window, 'scrollY', { value: 600, configurable: true, writable: true })
    window.dispatchEvent(new Event('scroll'))
    // A second jump before the rescue only re-arms the same rescue.
    Object.defineProperty(window, 'scrollY', { value: 1200, configurable: true, writable: true })
    window.dispatchEvent(new Event('scroll'))

    // The rescue is debounced and only covers the jump's destination.
    await vi.advanceTimersByTimeAsync(200)
    expect(group.children[1].classList.contains('in-view')).toBe(true)
    expect((group.children[1] as HTMLElement).style.transitionDelay).toBe('')
    expect(FakeIntersectionObserver.instances[0].unobserved).toContain(group.children[1])
    // The off-screen item is still waiting for its observer reveal.
    expect(group.children[0].classList.contains('in-view')).toBe(false)
  })

  it('ignores human-paced scrolling: entrances belong to the reveal line', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    // Wheel notches with reading pauses move the page a little at a time.
    // The item only peeks into the bottom edge as a preview sliver; no
    // matter how long the reader pauses, neither the rescue nor the
    // watchdog may force it, or every entrance would happen at the edge.
    stubRect(group.children[1], 740, 760)
    let y = 0
    for (const notch of [120, 110, 130, 115, 125]) {
      y += notch
      Object.defineProperty(window, 'scrollY', { value: y, configurable: true, writable: true })
      window.dispatchEvent(new Event('scroll'))
      await vi.advanceTimersByTimeAsync(500)
    }
    expect(group.children[1].classList.contains('in-view')).toBe(false)
  })

  it('the watchdog reveals content that is properly shown but never fired', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    // The observer silently fails for this item (it never delivers): the
    // user has scrolled it deep into view, so the watchdog must show it.
    stubRect(group.children[1], 100, 200)
    await vi.advanceTimersByTimeAsync(1_000)
    expect(group.children[1].classList.contains('in-view')).toBe(true)
    expect(FakeIntersectionObserver.instances[0].unobserved).toContain(group.children[1])
    // The off-screen item is still waiting.
    expect(group.children[0].classList.contains('in-view')).toBe(false)
  })

  it('the watchdog leaves preview slivers below the reveal line alone', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    // A peeking sliver is the intentional "more below" preview.
    stubRect(group.children[1], 740, 760)
    await vi.advanceTimersByTimeAsync(3_000)
    expect(group.children[1].classList.contains('in-view')).toBe(false)
  })

  it('rescues content that a resize pulls into view and re-arms the observer', async () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.useFakeTimers()
    const group = mountGroup(2)
    render(<ScrollMotion />)

    stubRect(group.children[1], 100, 200)
    window.dispatchEvent(new Event('resize'))
    await vi.advanceTimersByTimeAsync(200)
    expect(group.children[1].classList.contains('in-view')).toBe(true)

    // The observer is rebuilt with fresh pixel margins for the new viewport.
    expect(FakeIntersectionObserver.instances[0].disconnected).toBe(true)
    expect(FakeIntersectionObserver.instances.length).toBeGreaterThanOrEqual(2)
  })

  it('returns the page to its server-rendered state on unmount', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const group = mountGroup(2)
    const { unmount } = render(<ScrollMotion />)

    deliver(FakeIntersectionObserver.instances[0], [group.children[0], group.children[1]])
    unmount()

    expect(document.documentElement.getAttribute('data-motion')).toBeNull()
    for (const child of Array.from(group.children) as HTMLElement[]) {
      expect(child.classList.contains('in-view')).toBe(false)
      expect(child.style.transitionDelay).toBe('')
    }
  })
})
