import { expect, test } from './support/fixtures'

// Accessibility is measured without motion: scroll-reveal opacity is a
// transient frame, not a stable user state, and reduced-motion users see the
// final layout.
test.use({ reducedMotion: 'reduce' })

const pages = [
  { path: '/', name: 'home EN' },
  { path: '/pt/', name: 'home PT' },
  { path: '/es/', name: 'home ES' },
  { path: '/services/agentic-ai/', name: 'agentic AI' },
  { path: '/resources/', name: 'resources' },
  { path: '/products/data-foundation/', name: 'product' },
  { path: '/pt/produtos/data-foundation/', name: 'product PT' },
  { path: '/es/productos/data-foundation/', name: 'product ES' },
  { path: '/pt/recursos/', name: 'recursos' },
  { path: '/contact/', name: 'contact' },
  { path: '/insights/data-contracts-in-practice/', name: 'article' },
]

for (const entry of pages) {
  test(`WCAG AA has no serious or critical violations: ${entry.name}`, async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto(entry.path)
    const results = await makeAxeBuilder().analyze()
    const blocking = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    )
    expect(
      blocking.map((violation) => `${violation.id}: ${violation.help}`),
      JSON.stringify(blocking.map((violation) => violation.nodes.map((node) => node.target))),
    ).toEqual([])
  })
}
