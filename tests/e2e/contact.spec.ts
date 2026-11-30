import { expect, test } from './support/fixtures'

test('empty contact form is blocked with inline errors', async ({ page }) => {
  await page.goto('/contact/')
  let submitted = false
  page.on('request', (request) => {
    if (request.method() === 'POST' && request.url().includes('formspree')) submitted = true
  })

  await page.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByRole('alert').first()).toBeVisible()
  await expect(page.locator('#contact-name-error')).toBeVisible()
  await expect(page.locator('#contact-email-error')).toBeVisible()
  await expect(page.locator('#contact-message-error')).toBeVisible()
  expect(submitted).toBe(false)
})

test('invalid email and short message are rejected', async ({ page }) => {
  await page.goto('/contact/')
  await page.locator('#contact-name').fill('Ana Silva')
  await page.locator('#contact-email').fill('not-an-email')
  await page.locator('#contact-message').fill('Too short')
  await page.locator('#contact-consent').check()
  await page.getByRole('button', { name: 'Send message' }).click()

  await expect(page.locator('#contact-email-error')).toContainText('valid email')
  await expect(page.locator('#contact-message-error')).toBeVisible()
})

test('localized contact pages keep localized labels', async ({ page }) => {
  await page.goto('/pt/contato/')
  await expect(page.getByRole('button', { name: 'Enviar mensagem' })).toBeVisible()
  await page.goto('/es/contacto/')
  await expect(page.getByRole('button', { name: 'Enviar mensaje' })).toBeVisible()
})
