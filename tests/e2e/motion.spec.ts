import { expect, test } from './support/fixtures'

test('reduced motion keeps hero content visible and static', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('.terminal-ticker')).toBeVisible()
  await expect(page.locator('.terminal-line').first()).toBeVisible()
  await expect(
    page.getByRole('group', { name: 'Components across the lanes' }),
  ).toBeVisible()
  await expect(page.locator('.reveal').first()).toBeVisible()
})

test('the hero contains the motion elements without moving content', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.flow-packet')).toHaveCount(3)
  await expect(page.locator('.flow-dot').first()).toBeVisible()
  await expect(page.locator('.terminal-ticker')).toBeVisible()
  await expect(page.locator('.tech-logo').first()).toBeVisible()
})

test('reveal groups cascade in as the page scrolls', async ({ page }) => {
  await page.goto('/')

  // The controller arms itself after hydration.
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')

  const services = page.locator('#services [data-reveal-group]')
  const firstCard = services.locator('> *').first()
  const lastCard = services.locator('> *').last()
  await expect(firstCard).not.toHaveClass(/in-view/)

  await page.locator('#services').scrollIntoViewIfNeeded()
  await expect(firstCard).toHaveClass(/in-view/)
  await expect(lastCard).toHaveClass(/in-view/)
})

test('reduced motion keeps the reveal system completely disarmed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  // No JavaScript state, no hidden items: the page is exactly what the
  // server rendered.
  await expect(page.locator('html')).not.toHaveAttribute('data-motion', 'on')
  await expect(page.locator('#services [data-reveal-group] > *').first()).toBeVisible()

  await page.locator('#services').scrollIntoViewIfNeeded()
  await expect(page.locator('#services [data-reveal-group] > *').first()).not.toHaveClass(
    /in-view/,
  )
  await expect(page.locator('#services [data-reveal-group] > *').last()).toBeVisible()
})

test('entrances play inside the reading zone, not at the screen edge', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')

  // Scroll like a reader: one wheel notch, then a pause. The first gap
  // item must start its entrance above the very bottom of the screen,
  // where the eye can actually see the motion.
  let revealed: { top: number; viewport: number } | null = null
  for (let i = 0; i < 16 && !revealed; i += 1) {
    await page.mouse.wheel(0, 110)
    await page.waitForTimeout(480)
    revealed = await page.evaluate(() => {
      const item = document.querySelector('#advisor + section [data-reveal-group] > *')
      if (!(item instanceof Element) || !item.classList.contains('in-view')) return null
      return { top: item.getBoundingClientRect().top, viewport: window.innerHeight }
    })
  }
  expect(revealed).toBeTruthy()
  expect(revealed!.top).toBeLessThanOrEqual(revealed!.viewport * 0.94)
})

test('nothing visible rests hidden on the home page, and secondary pages stay static', async ({
  page,
}) => {
  // Home: the reveal controller arms, and anything on screen is revealed.
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')
  // Long enough for one watchdog pass.
  await page.waitForTimeout(1_200)
  const stuckHome = await page.evaluate(() =>
    [...document.querySelectorAll('[data-reveal-group] > *')].filter((c) => {
      if (c.classList.contains('in-view')) return false
      const r = c.getBoundingClientRect()
      return r.top < window.innerHeight && r.bottom > 0
    }).length,
  )
  expect(stuckHome, 'home has hidden items on screen').toBe(0)

  // Secondary pages: no controller, no hidden content, fully static.
  for (const path of [
    '/services/',
    '/services/ai-data-audit/',
    '/products/data-foundation/',
    '/contact/',
    '/resources/',
    '/insights/',
    '/about/',
    '/case-studies/',
  ]) {
    await page.goto(path)
    await expect(page.locator('html'), path).not.toHaveAttribute('data-motion', 'on')
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll('[data-reveal-group] > *')].filter(
          (c) => getComputedStyle(c).opacity !== '1',
        ).length,
    )
    expect(hidden, `${path} has hidden items`).toBe(0)
    await expect(page.locator('.cta-breathe')).toHaveCount(0)
  }
})

test('the header lifts off the page after scrolling and settles back at the top', async ({
  page,
}) => {
  await page.goto('/')
  const header = page.locator('#site-header')
  await expect(header).toHaveAttribute('data-scrolled', 'false')

  await page.evaluate(() => window.scrollTo(0, 400))
  await expect(header).toHaveAttribute('data-scrolled', 'true')

  // The header height never changes, so nothing below it moves.
  const height = await header.evaluate((el) => el.getBoundingClientRect().height)
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(header).toHaveAttribute('data-scrolled', 'false')
  expect(await header.evaluate((el) => el.getBoundingClientRect().height)).toBe(height)
})

test('primary CTAs carry a breathing halo for motion users only', async ({ page }) => {
  await page.goto('/')
  const cta = page.locator('.cta-breathe').first()
  await expect(cta).toBeVisible()
  expect(await cta.evaluate((el) => getComputedStyle(el, '::after').animationName)).toBe(
    'cta-breathe',
  )

  const reduced = await page.context().newPage()
  await reduced.emulateMedia({ reducedMotion: 'reduce' })
  await reduced.goto('/')
  const calm = reduced.locator('.cta-breathe').first()
  await expect(calm).toBeVisible()
  expect(await calm.evaluate((el) => getComputedStyle(el, '::after').animationName)).toBe('none')
  await reduced.close()
})
