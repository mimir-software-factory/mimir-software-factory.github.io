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
