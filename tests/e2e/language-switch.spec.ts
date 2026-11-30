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

test('the product page switches across all three locales', async ({ page }) => {
  await page.goto('/products/data-foundation/')

  await page.getByRole('link', { name: 'PT', exact: true }).first().click()
  await expect(page).toHaveURL(/\/pt\/produtos\/data-foundation\/$/)
  expect(await page.locator('html').getAttribute('lang')).toBe('pt-BR')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Uma plataforma de dados governada',
  )

  await page.getByRole('link', { name: 'ES', exact: true }).first().click()
  await expect(page).toHaveURL(/\/es\/productos\/data-foundation\/$/)
  expect(await page.locator('html').getAttribute('lang')).toBe('es-419')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Una plataforma de datos gobernada',
  )
})
