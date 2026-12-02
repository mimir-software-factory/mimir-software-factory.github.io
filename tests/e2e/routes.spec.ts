import { expect, test } from './support/fixtures'

// A sitemap-driven smoke test: every canonical URL must render with one H1
// and the locale-appropriate document language.
const routes = [
  '/',
  '/services/',
  '/services/ai-data-audit/',
  '/services/data-platforms/',
  '/services/ai-ml/',
  '/services/agentic-ai/',
  '/about/',
  '/lab/',
  '/insights/',
  '/resources/',
  '/contact/',
  '/products/data-foundation/',
  '/case-studies/',
  '/case-studies/from-siloed-systems-to-governed-lakehouse/',
  '/pt/',
  '/pt/servicos/',
  '/pt/recursos/',
  '/pt/produtos/data-foundation/',
  '/pt/contato/',
  '/pt/estudos-de-caso/',
  '/pt/estudos-de-caso/de-sistemas-em-silos-ao-lakehouse-governado/',
  '/es/',
  '/es/servicios/',
  '/es/recursos/',
  '/es/productos/data-foundation/',
  '/es/contacto/',
  '/es/casos-de-estudio/',
  '/es/casos-de-estudio/de-sistemas-en-silos-al-lakehouse-gobernado/',
]

for (const route of routes) {
  test(`route renders: ${route}`, async ({ page }) => {
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    const lang = await page.locator('html').getAttribute('lang')
    expect(lang).toBe(route.startsWith('/pt/') ? 'pt-BR' : route.startsWith('/es/') ? 'es-419' : 'en-AU')
  })
}
