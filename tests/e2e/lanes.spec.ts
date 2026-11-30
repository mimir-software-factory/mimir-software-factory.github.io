import { expect, test } from './support/fixtures'

test('lane carousel presents the complete solution per lane', async ({ page }) => {
  await page.goto('/products/data-foundation/')

  const carousel = page.getByRole('region', { name: 'Four lanes, one complete solution' })
  await expect(carousel).toBeVisible()
  await expect(carousel.getByRole('group')).toHaveCount(4)

  const first = carousel.getByRole('group', { name: /1 of 4: AWS-native lakehouse/ })
  await expect(first).toBeVisible()
  for (const label of ['Quality gates', 'Agentic BI', 'MLOps and LLMOps', 'Agentic development']) {
    await expect(first.getByText(label, { exact: true })).toBeVisible()
  }
  await expect(first.getByText('Data governance', { exact: true })).toBeVisible()
  await expect(first.getByText('Run service', { exact: true })).toBeVisible()
})

test('lane tabs move the carousel to each lane', async ({ page }) => {
  await page.goto('/products/data-foundation/')

  await page.locator('nav[aria-label="Lane slides"] a').nth(1).click()
  await expect(page).toHaveURL(/#lane-databricks$/)
  await expect(
    page.getByRole('group', { name: /2 of 4: AWS Databricks lakehouse/ }),
  ).toBeVisible()

  await page.locator('nav[aria-label="Lane slides"] a').nth(3).click()
  await expect(page).toHaveURL(/#lane-open$/)
  await expect(
    page.getByRole('group', { name: /4 of 4: Open lakehouse on Kubernetes/ }),
  ).toBeVisible()
})
