import { expect, test } from './support/fixtures'

const hubs = [
  { path: '/resources/', locale: 'en', heading: 'Working templates, free to use.' },
  { path: '/pt/recursos/', locale: 'pt', heading: 'Modelos de trabalho, gratuitos para usar.' },
  { path: '/es/recursos/', locale: 'es', heading: 'Plantillas de trabajo, gratis para usar.' },
]

for (const hub of hubs) {
  test(`resource hub renders six downloads (${hub.locale})`, async ({ page }) => {
    const response = await page.goto(hub.path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1, name: hub.heading })).toBeVisible()

    const downloads = page.locator(`a[download][href^="/resources/${hub.locale}/"]`)
    await expect(downloads).toHaveCount(6)
  })
}

test('a resource downloads as markdown', async ({ page }) => {
  await page.goto('/resources/')
  const link = page.locator('a[download][href$="/audit-readiness-checklist.md"]')
  await expect(link).toHaveCount(1)

  const [download] = await Promise.all([page.waitForEvent('download'), link.click()])
  expect(download.suggestedFilename()).toBe('audit-readiness-checklist.md')

  const response = await page.request.get('/resources/en/audit-readiness-checklist.md')
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('text/markdown')
  const body = await response.text()
  expect(body.startsWith('# AI and data audit readiness checklist')).toBe(true)
})
