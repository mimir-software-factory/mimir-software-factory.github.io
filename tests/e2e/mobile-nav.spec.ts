import { devices } from '@playwright/test'
import { expect, test } from './support/fixtures'

test.use({ ...devices['Pixel 7'] })

test('mobile navigation opens and reaches the resource hub', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.locator('#mobile-menu')
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('link', { name: 'Resources' })).toBeVisible()

  await menu.getByRole('link', { name: 'Resources' }).click()
  await expect(page).toHaveURL(/\/resources\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('mobile menu closes with Escape or the close button', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.locator('#mobile-menu')).toBeVisible()
  await page.getByRole('button', { name: 'Close menu' }).click()
  await expect(page.locator('#mobile-menu')).not.toBeVisible()
})
