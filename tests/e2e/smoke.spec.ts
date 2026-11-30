import { expect, test } from './support/fixtures'

const homes = [
  { path: '/', lang: 'en-AU', proof: 'Agentic AI', title: 'Mímir Software Factory' },
  { path: '/pt/', lang: 'pt-BR', proof: 'IA Agêntica', title: 'Mímir Software Factory' },
  { path: '/es/', lang: 'es-419', proof: 'IA Agéntica', title: 'Mímir Software Factory' },
]

for (const home of homes) {
  test(`home page renders in ${home.lang}`, async ({ page }) => {
    const response = await page.goto(home.path)
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(new RegExp(home.title))
    expect(await page.locator('html').getAttribute('lang')).toBe(home.lang)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.getByText(home.proof, { exact: false }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /Mímir/i }).first()).toBeVisible()
  })
}

test('service hub links to the four services', async ({ page }) => {
  await page.goto('/services/')
  for (const name of ['AI & Data Audit', 'Data Platforms', 'AI/ML Engineering', 'Agentic AI']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
  }
})

test('agentic AI detail page has deliverables and FAQs', async ({ page }) => {
  const response = await page.goto('/services/agentic-ai/')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Put agents to work')
  await expect(page.getByRole('heading', { name: 'Deliverables' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Questions about agentic AI' })).toBeVisible()
})

test.describe('not found', () => {
  // Chromium logs the deliberate 404 document as a console error.
  test.use({ allowedConsoleErrors: [/status of 404/] })

  test('unknown routes serve the custom 404 with a 404 status', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist/')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })
})

test('product page renders the architecture, lanes and offers', async ({ page }) => {
  const response = await page.goto('/products/data-foundation/')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'A governed data platform as code',
  )
  await expect(
    page.getByRole('heading', { name: 'Four lanes, one complete solution' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Ways to start' })).toBeVisible()
  await expect(page.getByText('One governed platform. Every lane. Every layer.')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'The full version we are building' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'One stamped repository, three integrated layers' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'A full-batteries dbt project' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'An agentic development pipeline' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Merge and apply' })).toBeVisible()
  await expect(page.getByRole('img', { name: /Sources flow through ingestion/i })).toBeVisible()
  await expect(
    page.getByRole('img', { name: /Illustrative readiness profile/i }),
  ).toBeVisible()
})

test('contact page renders the form', async ({ page }) => {
  await page.goto('/contact/')
  await expect(page.locator('#contact-form')).toBeVisible()
  await expect(page.getByRole('button', { name: /Send|Enviar|Enviar mensagem/i })).toBeVisible()
})
