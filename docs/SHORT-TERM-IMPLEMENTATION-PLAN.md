# Short-term implementation plan: data-foundation product launch

Status: implemented and verified, 30 November 2026.
Scope: one release train covering the product page, build-time diagrams and charts, Excel resources and the CSS motion layer.
Owner: founder.
Execution mode: Build agent, workstream by workstream, each step green before the next.

## Completion record

All workstreams shipped on 30 November 2026.

| Commit | Contents |
|---|---|
| `278d126` | Icon packs, Mermaid renderer, pipeline diagram, diagram tests |
| `e9993e4` | Product page, locale availability, nav, schema, OG cards |
| `5f3aad5` | ECharts SSR renderer and readiness radar |
| `176e7b7` | 18 branded Excel workbooks and the resources switch |
| `9110f9b` | CSS-only motion layer, ticker, marquee, scroll reveal |

Deviations from the written plan, all deliberate:

- The product architecture is a hand-composed SVG
  (`components/diagrams/ProductArchitecture.tsx`) instead of Mermaid. Mermaid's
  auto-layout could not place the orchestration and governance control plane
  without clipped labels and crossed edges. Mermaid remains implemented and
  tested through `content/diagrams/pipeline-flow.mmd` for article figures.
- ECharts uses its native Node SSR string renderer, not a Playwright pass. This
  is faster and has no browser dependency.
- ExcelJS stores formulas without calculating them; `fullCalcOnLoad` is set and
  the example score carries a cached result. ExcelJS has no native charts, so
  progress is shown with COUNTIF and conditional formatting.
- Scroll reveal uses CSS scroll-driven animations (Baseline in October 2026),
  with no JavaScript.

Verification at release: 118 unit, 53 artifact and 70 browser tests passing;
51 sitemap URLs; coverage 89.5% statements, 92.4% branches, 89.8% functions,
90.8% lines.

Post-release extension, same day: the lane section is now a slide carousel
where each lane shows the complete solution (quality gates, agentic BI, MLOps,
agentic development, governance and run), and a stamped-repository section
explains the three layers that land in the customer repo: infrastructure as
code, a full-batteries dbt project for transformation and orchestration, and the
agentic development pipeline on the same gates.

The PT-BR and es-419 product pages shipped in the same release. The locale
mechanism now returns all three locales, hreflang and the sitemap include the
translated pages, and the switcher offers EN, PT and ES on the product page.

Related: [REQUIRED-SETUP.md](./REQUIRED-SETUP.md), [NEXT-ACTIONS.md](./NEXT-ACTIONS.md), [QUALITY-GATES.md](./QUALITY-GATES.md), [diagrams.md](./diagrams.md).

---

## 1. Objective

Add a product offering to the website for **data-foundation by Mímir Software Factory**, presented as the vision product described in the product documentation, not as the current build-state narrative. Alongside it, add the capabilities needed to make every article and product page look professional:

1. Build-time Mermaid diagrams with AWS and concept icons.
2. Build-time ECharts charts, rendered to SVG in Node.
3. Branded Excel workbooks replacing the Markdown resource downloads.
4. A CSS/SVG motion layer for the hero and sections, with zero runtime JavaScript.

No `DNX` branding appears anywhere. No prices, dates of availability, partner tiers, production claims or accuracy figures are published.

---

## 2. Non-goals

- No `/products/` hub yet; there is one product.
- No PT/ES translation of the product page in this release; the locale-availability mechanism exists so it can be added without rework.
- No article diagrams beyond the product page in this release.
- No runtime Mermaid, ECharts or animation library in the site bundle.
- No changes to the services, about, lab or legal pages beyond navigation and cross-links.

---

## 3. Research decisions (checked 30 November 2026)

| # | Decision | Alternatives considered | Evidence |
|---|---|---|---|
| R1 | Pin **mermaid 11.17.2** and render at build time to SVG | Client-side mermaid (adds ~1 MB JS); latest 12.4.0 (newer, smaller ecosystem evidence) | Architecture diagrams exist since 11.1.0 and accept `pack:icon` names after `registerIconPacks`; `deterministicIds` produces stable SVG for version control. The sibling project runs 11.17.2 with the same icon and accessibility patterns. |
| R2 | Curate **Iconify packs** (`logos` incl. all `aws-*`, `mdi`, `lucide`) instead of downloading the AWS ZIP | Official AWS Architecture Icons ZIP; full Iconify packs (24 MB) | Mermaid documents `registerIconPacks` and `logos:aws-s3` usage directly. A curated subset matches the sibling's 700 KB gate. |
| R3 | Render charts with **ECharts SSR in Node**, no browser | Playwright + `echarts.init(dom)` | ECharts 5.3+ (and 6.x) supports `echarts.init(null, null, { renderer: 'svg', ssr: true, width, height })` then `renderToSVGString()`, zero dependency. Faster and simpler than a browser pass. |
| R4 | **ExcelJS 4.4.0** for workbooks | SheetJS CE; Python openpyxl | MIT, images, data validation, formulas, styles, freeze panes. Known limits: formulas are stored but not calculated, and native charts are not supported. Neither is required. |
| R5 | CSS **scroll-driven animations** for reveals, gated by `@supports` | IntersectionObserver JS | Baseline newly available October 2026: Chrome 115+, Safari 26+, Firefox 159+, about 89% global usage at the March 2026 count. No JS, progressive enhancement. |
| R6 | Pipeline motion via CSS `translateY`, **not SMIL** | `animateMotion`; CSS `offset-path` | SMIL ignores the reduced-motion CSS kill switch; `offset-path` has patchy SVG support. The hero spine is vertical, so `translateY` is exact and universally supported. |

Troubleshooting notes derived from the research are in section 10.

---

## 4. Workstreams

### W0. Dependencies and scripts (0.25 day)

DevDependencies, pinned:
- `mermaid@11.17.2`
- `echarts@6.1.0`
- `exceljs@4.4.0`

Scripts:
- `icons` — generate icon packs and marquee logos
- `diagrams` — render `content/diagrams/*.mmd` to SVG
- `charts` — render `content/charts/*.json` to SVG
- `resources` — build the 18 Excel workbooks

Acceptance: `npm ci --dry-run` passes; no runtime dependency added; lockfile committed.

### W1. Icon packs and logo assets (0.5 day)

Files:
- `scripts/generate-icon-packs.mjs`
- `assets/icons/icon-packs.json` (generated)
- `public/brand/logos/*.svg` (generated)
- `docs/diagrams/icon-packs.md` (generated catalog)

Behaviour:
- Fetch each pack once from `https://unpkg.com/@iconify-json/<prefix>@1/icons.json`.
- `logos`: keep every `aws-*` icon plus `dbt`, `terraform`, `kubernetes`, `postgresql`, `apache-spark`, `databricks`, `opentofu`.
- `mdi`: concept glyphs (database, shield-lock, cash, robot, layers, chart families).
- `lucide`: the UI family used by the site.
- Fail if the emitted JSON exceeds 700 KB.
- Emit standalone SVG files for the marquee list from the same bodies, so the site needs no Iconify runtime.
- Write the catalog with exact names; authors copy names from it.

Acceptance: `npm run icons` idempotent; size gate passes; catalog lists every icon; marquee SVGs open correctly.

### W2. Mermaid diagram pipeline (1 day)

Files:
- `lib/diagrams/accessibility.ts` (port of the sibling's `lib/mermaid/accessibility.ts`)
- `tests/lib/diagram-accessibility.test.ts`
- `scripts/render-diagrams.mjs`
- `content/diagrams/product-architecture.mmd`
- `content/diagrams/manifest.json` (generated)
- `public/diagrams/product-architecture.svg` (generated)
- `components/ui/FigureDiagram.tsx`

Authoring contract:
```
%% title: Product architecture
%% description: One sentence read by screen readers.
architecture-beta
service raw(logos:aws-s3)[S3 raw zone]
...
```
- `%% description:` is mandatory; the renderer fails without it (native `accDescr` is unreliable across diagram types).
- Every `pack:name` token is validated against `assets/icons/icon-packs.json`; unknown names fail with the offending token. Never ship a blank icon tile.

Renderer:
1. Launch Chromium through the existing Playwright setup.
2. `mermaid.initialize({ startOnLoad: false, deterministicIds: true, deterministicIDSeed: <slug>, securityLevel: 'strict', theme: 'base', themeVariables: <brand light tokens> })`.
3. `mermaid.registerIconPacks([...])` from the generated packs.
4. `mermaid.render(slug, code)`; inject `<title>` and `<desc>` from the comments; set `role="img"`.
5. Write the SVG and manifest entry `{ slug, title, description, width, height, sha256 }`.
6. Do not enable `randomize` (added in 11.14); layout must be stable.

`FigureDiagram`: server component with `img` dimensions from the manifest (no CLS), localized caption from the dictionary, and the SVG's own title/desc in English.

Acceptance: `npm run diagrams` deterministic; artifact test validates SVG parses, contains `<desc>`, has no `<script>`; manifest matches files.

### W3. ECharts pipeline (0.5 day)

Files:
- `scripts/render-charts.mjs`
- `content/charts/readiness-profile.json`
- `content/charts/manifest.json` (generated)
- `public/charts/readiness-profile.svg` (generated)
- `components/ui/FigureChart.tsx`
- `tests/lib/chart-spec.test.ts`

Chart JSON:
```jsonc
{ "slug": "readiness-profile", "title": "Readiness profile",
  "description": "REQUIRED spoken description", "width": 720, "height": 460,
  "option": { /* native ECharts setOption */ } }
```

Renderer:
- `echarts.init(null, null, { renderer: 'svg', ssr: true, width, height })`
- `setOption({ animation: false, backgroundColor: 'transparent', ... })`
- `renderToSVGString()`, inject `<title>/<desc>`, write file and manifest, `dispose()`.
- Fail when `description` is missing.

Content rule: the only chart is the **readiness radar**, six real dimensions (technology, process, team, quality, governance, AI), explicitly labelled **Illustrative profile**. No customer data, no accuracy figures.

Acceptance: `npm run charts` produces valid SVG with `<desc>`; artifact test passes; JSON schema test rejects missing descriptions.

### W4. Product page `/products/data-foundation/` (1.5 days)

Files:
- `lib/i18n/types.ts` — `RouteKey` + `'product'`; `SiteContent.product?: ProductContent`
- `lib/i18n/routes.ts` — route and `productLocales: Locale[] = ['en']`
- `lib/i18n/locales.ts` or `seo.ts` — `localesFor(routeKey)` helper
- `lib/i18n/dictionaries/en.ts` — full product block
- `components/pages/ProductPage.tsx`, `components/ui/LaneCard.tsx`
- `app/(en)/products/data-foundation/page.tsx`
- `lib/schema.ts` — `softwareProductSchema()`
- `scripts/prepare-images.mjs` — product OG cards
- `components/layout/DesktopNav.tsx`, `MobileNav.tsx`, `Footer.tsx`, `LanguageSwitcher.tsx`
- `components/pages/HomePage.tsx` — teaser section
- `app/sitemap.ts`, `lib/seo.ts` — locale-aware alternates/sitemap

Locale-availability mechanism (critical):
- `localesFor('product')` returns `['en']` until translations exist.
- `languageAlternates`, `pageMetadata`, `sitemap.ts`, `LanguageSwitcher` and the nav consume it. The EN product page emits only `en-AU` + `x-default`, and the switcher does not offer PT/ES for that route.
- Existing pages keep four alternates. Artifact test special-cases the product page.

Page anatomy:
1. Hero: eyebrow, positioning line, CTAs, chips.
2. Problem.
3. Six pillars with claim-safe proof lines.
4. Architecture diagram (`FigureDiagram`) and readiness radar (`FigureChart`).
5. Operating model, eight steps: Assess, Stamp, Configure, Gate, Apply, Prove, Run, Expand.
6. Four lanes with canonical names (`aws-native`, `databricks`, `open-aws`, `open`); open lanes badged technical preview.
7. Curated offers: Readiness Sprint, Data Platform Health Check, Data Platform Starter D1/D2, Expansion units, Run subscription, AI Proof Lab, Governance Pack.
8. What it is not.
9. Visible FAQ (no schema) and CTA band.
10. Cross-links to services, resources and lab.

Navigation:
- `primaryNav` becomes `services, product, about, insights, resources, contact`.
- **Lab moves to the footer only.** The lab page and home lab section stay.
- Footer adds the product under Services.

Schema: `SoftwareProduct` with `name`, `description`, `applicationCategory`, `provider: { '@id': organizationId }`, `featureList`; plus `BreadcrumbList`. No offers or prices in schema.

Content rules (tests enforce): no `DNX`, no "proven", "production-ready", "battle-tested", "no lock-in", "single source of truth", "chat with your data", "golden layer", "sovereign", "compliant", "certified", no accuracy figures, no partner tiers, no dates, no prices. Use "designed to", "in your AWS accounts", "cost estimated before every change", "curated layer", "dbt Core".

Acceptance: typecheck/lint/unit/artifact green; product page 200 with correct schema and diagram; all other pages unchanged; site-wide `DNX` count is zero.

### W5. Excel resources (1.25 days)

Files:
- `scripts/build-resources.mjs`
- `scripts/resources-copy.mjs` (trilingual cover and commercial copy)
- `public/resources/{en,pt,es}/*.xlsx` (18 generated; `.md` stays as source, no longer linked)
- `components/pages/ResourcesPage.tsx`
- `tests/support/static-server.mjs` (xlsx MIME)
- `scripts/check-site.mjs`
- dictionaries: format labels
- `package.json`: `resources`

Workbook structure:
1. **Cover** — Mímir logo (`public/brand/mimir-mark-480.png`), byline, what it is / how to use, "free to use, generic template, not client deliverables".
2. **Mímir** — commercial information: who we are, services overview with links, how to start with the audit, contact email, site, LinkedIn. No prices, no dates.
3. **Template sheets**, brand palette, freeze panes, print areas, footer:
   - Checklists: `# | Item | Status ▾ | Owner | Notes`, validation list, conditional formatting, COUNTIF progress.
   - Scoring: criteria sheet with weights, scoring sheet with 1–5 validation and `SUMPRODUCT` weighted score, colour scale, example row.
   - Data contract: labelled fields, severity/channel dropdowns, change-management table.
   - ADR: fields + options table + status dropdown.

Known ExcelJS limits handled explicitly:
- Formulas are stored, not calculated. Provide a cached `result` where a value should display before recalculation, and document that Excel recalculates on open.
- No native charts. None are required; progress is shown with numbers and conditional formatting.
- Images accept png/jpeg/gif only; use the PNG mark, not WebP.

Acceptance: 18 valid workbooks; `PK` zip magic; `xl/workbook.xml` present; each ≤ 150 KB; localized spot-check; no `.md` linked in `out/`.

### W6. Motion layer, CSS/SVG only (0.75 day)

Files:
- `app/globals.css` — tokens, keyframes, `.reveal`, marquee, ticker
- `components/diagrams/SystemFlow.tsx` — packet loop
- `components/ui/TechMarquee.tsx`, `components/ui/TerminalTicker.tsx`
- `components/ui/Section.tsx` — `reveal` class
- dictionaries: `hero.ticker` lines, `hero.stack` labels, `common.componentsLabel`

Behaviour:
1. **Pipeline packets**: three `<g>` wrappers animated with `translateY` over the vertical spine, staggered delays, opacity ramps; node dots pulse with CSS. Reduced-motion rule disables all.
2. **Terminal ticker**: stacked localized lines, one visible at a time with `steps()`; `aria-hidden`.
3. **Tech marquee**: duplicated track, second copy `aria-hidden`, `translateX(-50%)` loop, pause on hover/focus, logos from `public/brand/logos/`.
4. **Scroll reveal**: 
   ```css
   @supports (animation-timeline: view()) {
     @media (prefers-reduced-motion: no-preference) {
       .reveal { animation: reveal-in linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
     }
   }
   @media print { .reveal { animation: none !important; } }
   ```
   `animation-timeline` must come **after** the `animation` shorthand (the shorthand resets it). Delay staggering via `--reveal-delay`.
5. Existing staggered entrance classes extended to the diagram and proof strip.

Acceptance: E2E reduced-motion smoke shows content static; content visible without support; page-weight budget unchanged; no JS added.

---

## 5. Sequencing and gates

| Step | Work | Gate |
|---|---|---|
| S0 | W0 dependencies and scripts | `npm ci --dry-run`; lockfile |
| S1 | W1 icon packs and logos | `npm run icons`; size gate |
| S2 | W2 accessibility lib, renderer, product diagram | `npm run diagrams`; artifact SVG tests |
| S3 | W4 plumbing: routes, `localesFor`, alternates, sitemap, switcher, schema | typecheck, unit, artifact hreflang |
| S4 | W4 EN content, page, nav/footer, home teaser, cross-links | full verify + E2E smoke + guardrail greps |
| S5 | W3 chart renderer and readiness radar | `npm run charts`; artifact chart tests |
| S6 | W5 workbook builder and resources switch | `npm run resources`; artifact workbook tests |
| S7 | W6 motion layer | E2E reduced-motion; page-weight |
| S8 | Docs, `npm run verify:full`, deploy, live verification | CI green; live checks |

Each step is a commit. Do not start the next step with a red gate.

---

## 6. Testing matrix

| Layer | New coverage |
|---|---|
| Unit | Accessibility comment parser; locale availability; product dictionary banned words; chart spec requires description; resources copy parity |
| Artifact | SVG valid/no scripts; manifest matches; product page schema and alternates; no DNX anywhere; 18 workbooks valid; no `.md` links; page-weight |
| E2E | Product page smoke; reduced-motion home; marquee/ticker presence; existing 60 tests stay green |
| Supply chain | Existing audit, gitleaks, lockfile gates unchanged |

---

## 7. Acceptance criteria (release)

- [ ] `npm run verify:full` green, with the new tests added.
- [ ] `/products/data-foundation/` live with `SoftwareProduct` schema, architecture diagram with AWS icons, readiness radar, offers and lanes.
- [ ] All four lanes shown; open lanes marked technical preview.
- [ ] No `DNX`, no banned claims, no prices/dates anywhere in `out/`.
- [ ] Resources download `.xlsx` with correct MIME; 18 workbooks valid.
- [ ] Hero pipeline loops; ticker and marquee run; content static under reduced motion.
- [ ] Page-weight and bundle budgets unchanged (no runtime libraries).
- [ ] Lighthouse, accessibility and existing E2E remain green.
- [ ] Founder photo still live.

---

## 8. Effort and calendar

| Workstream | Effort |
|---|---|
| W0 dependencies/scripts | 0.25 day |
| W1 icon packs | 0.5 day |
| W2 diagrams | 1 day |
| W3 charts | 0.5 day |
| W4 product page | 1.5 days |
| W5 Excel resources | 1.25 days |
| W6 motion | 0.75 day |
| Verification and release | 0.5 day |
| **Total** | **6.25 focused days** |

Suggested split: days 1–2 pipeline and product page, day 3 charts and workbooks, day 4 motion, docs and release, day 5 buffer for PT/ES translation review (not part of this release).

---

## 9. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Mermaid architecture syntax is beta and may change | Low | Medium | Pin 11.17.2; renderer validation; upgrade deliberately with visual diff |
| Icon name missing from the curated pack | Medium | Low | Validate every token and fail with the name; catalog is generated |
| Mermaid output varies between runs | Low | Low | `deterministicIds` + fixed seed; committed SVGs reviewed in diffs |
| ECharts SSR API changes in v6 | Low | Low | Official SSR path; unit test renders one chart; fallback documented |
| Excel formulas show blank before recalculation | Medium | Low | Set cached `result`; note in the workbook cover |
| ExcelJS cannot add native charts | Certain | None | Progress uses COUNTIF and conditional formatting instead |
| Scroll-driven animation leaves content hidden in print | Medium | Medium | `@media print` reset and `@supports` gate |
| EN-only product page breaks hreflang/sitemap | Medium | High | `localesFor` mechanism with unit and artifact tests |
| Nav crowding after adding Products | Low | Low | Lab moves to footer; desktop nav stays at six items |
| Jekyll branch deploy overwrites the site briefly | Certain until fixed | Medium | User action: Pages source to GitHub Actions (see NEXT-ACTIONS) |

---

## 10. Troubleshooting notes

- **Mermaid `animation-timeline`/theme**: theme variables must be set before `render`; icon packs register once per page load; an unknown icon renders a blank tile without an error, hence the token validation.
- **Scroll reveal appears not to work**: `animation-timeline` must be declared after the `animation` shorthand; use `animation-duration: auto` semantics and `animation-range: entry 0% entry 60%`.
- **Reveal hides content in print or unsupported browsers**: keep the animation inside `@supports` and add the print reset; content is visible by default.
- **ECharts SSR returns an empty string**: `ssr: true` and explicit `width`/`height` are mandatory; the container argument must be `null`.
- **ExcelJS image fails**: only png/jpeg/gif; the brand mark is PNG at `public/brand/mimir-mark-480.png`.
- **Workbook looks flat in LibreOffice**: conditional formatting and validation are supported; verify with `libreoffice --headless --convert-to pdf` during development.
- **Playwright cannot launch Chromium on WSL**: use the existing `scripts/with-playwright-libs.sh` bootstrap.

---

## 11. Rollback

- Product page: remove the route, `product` dictionary block and nav entry; keep services unchanged.
- Diagrams/charts: delete generated SVGs and manifest entries; the site falls back to no figures.
- Excel: revert the resources page download extension to `.md`; keep both generated folders if needed.
- Motion: remove the `.reveal` class application and the three motion components; CSS keyframes can stay unused.
- Each workstream is an independent commit, so `git revert <sha>` is sufficient.

---

## 12. Open items outside this release

1. Article figures and article-specific OG cards.
2. `/products/` hub when a second product exists.
3. Pages source switch to GitHub Actions (removes the deployment race).
4. PostHog, Search Console and Bing verification (see [REQUIRED-SETUP.md](./REQUIRED-SETUP.md)).
