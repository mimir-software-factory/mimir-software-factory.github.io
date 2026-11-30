import { expect, test } from './support/fixtures'

test('language switcher keeps the current route across locales', async ({ page }) => {
  await page.goto('/services/agentic-ai/')

  await page.getByRole('link', { name: 'PT', exact: true }).first().click()
  await expect(page).toHaveURL(/\/pt\/servicos\/ia-agentica\/$/)
  expect(await page.locator('html').getAttribute('lang')).toBe('pt-BR')

  await page.getByRole('link', { name: 'ES', exact: true }).first().click()
  await expect(page).toHaveURL(/\/es\/servicios\/ia-agentica\/$/)
  expect(await page.locator('html').getAttribute('lang')).toBe('es-419')
})

test('switching locale on the resource hub keeps the hub', async ({ page }) => {
  await page.goto('/resources/')
  await page.getByRole('link', { name: 'ES', exact: true }).first().click()
  await expect(page).toHaveURL(/\/es\/recursos\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Plantillas')
})

test('the product page only offers locales that have content', async ({ page }) => {
  await page.goto('/products/data-foundation/')
  await expect(page.getByRole('link', { name: 'EN', exact: true }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'PT', exact: true })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'ES', exact: true })).toHaveCount(0)
})
