# Mímir Software Factory — Website deep assessment and improvement proposal

**Status:** Assessment complete. The case study in section 6 is implemented in this change set.
**Date:** 2 December 2026
**Scope:** Full review of the static site: routes, dictionaries, components, SEO and structured data, tests and quality gates, internal docs, plus the first delivered engagement note (the anonymised case study).
**Basis:** Repository at commit `42daf8d` ("remove my personal profiles"), the built export contract, and the full test suite configuration. Every claim below was verified against code, not inferred.
**Relationship to other docs:** This extends, and where useful corrects, [GTM-PRE-DOCUMENT.md](./GTM-PRE-DOCUMENT.md) (1 Dec 2026). It does not replace it: the pre-document remains the strategy source of truth; this document is the engineering assessment and the record of the first proof asset.

---

## 0. Executive summary

The site is technically excellent and editorially disciplined. Five layers of quality gates, trilingual parity enforced by tests, build-time diagrams and charts with zero client runtime, honest copy with no fake logos, no invented metrics and no prices. As an asset, it is pre-GTM rather than market-ready, exactly as the pre-document concludes.

The gap is not craft. It is **proof, focus, distribution and measurement**. This assessment confirms the pre-document's scorecard (overall 2.6/5) and adds findings it does not cover, mostly small integrity issues that are cheap to fix:

1. **There is no evidence of delivered work anywhere on the site.** The Lab page explicitly says its reference designs "are not client case studies". The README promises case studies "until real case studies exist". This is the single biggest trust gap, and the pre-document already ranks it P0. Section 6 closes it with the first anonymised engagement note, implemented in this change set.
2. **A handful of hard-coded, non-localised strings leak English or Portuguese into the wrong locales** (site-wide CTA band, product page carousel and repository section, hero tickers). Small, visible, cheap to fix.
3. **Built but unused capability:** the Mermaid diagram pipeline renders `pipeline-flow.svg`, tested and shipped, referenced by no page. The case study now uses this pipeline, so the capability stops being dead weight.
4. **Measurement is fully wired but dormant** (no PostHog key, no search verification, no Cal.com link), and the Pages source is still on branch deploys, so every push briefly serves the README as the homepage. These are account-level actions, not code; nothing in this repository can ship them.
5. **Founder entity weakened** by the recent removal of personal profiles: `personSchema` lost its `sameAs` links and the About page now links only the company LinkedIn. Understandable privacy choice; the E-E-A-T cost should be a conscious trade-off, partially recoverable via an author page on this domain.

The highest-leverage improvement available this week was not another gradient or another article: it was **publishing the first real engagement**. That is what this change set does.

---

## 1. Current state (verified at HEAD)

| Area | Evidence |
|---|---|
| Locales | EN (`/`), pt-BR (`/pt/`), es-419 (`/es/`) |
| Routes | Home, services hub + 4 details, product, about, lab, insights hub + 3 articles, resources, contact, thank-you (noindex), privacy, terms, 404 |
| Sitemap | 51 URLs with per-locale alternates and `x-default` |
| Dictionaries | 3 × ~1,900 lines, shape- and array-length parity enforced by `tests/lib/i18n.test.ts` |
| Structured data | `Organization` (+4-service `hasOfferCatalog`), `Person`, `WebSite`, `Service` ×4, `SoftwareProduct`, `Article` ×3, `BreadcrumbList` |
| SEO | Canonicals, 4 hreflang per page, per-locale and per-article OG cards, sitemap, robots with AI-crawler allowlist, verification hooks |
| Resources | 6 templates × 3 locales = 18 branded Excel workbooks generated from Markdown sources |
| Quality gates | Typecheck, lint, unit (coverage ratchet 85/88), artifact contracts over `out/`, Playwright + axe E2E, Lighthouse CI, gitleaks, lockfile and signature checks |
| Analytics | PostHog integration, cookieless, events on every CTA; **inactive without a project key** |
| Deployment | GitHub Actions workflow deploys `out/`; **Pages source still on branch deploy** (README window on every push until switched) |
| Proof | Reference architectures only. No case studies, testimonials, client logos or outcome metrics. **Closed for one engagement by this change set** |

---

## 2. What is strong (keep, do not touch)

- **Static export discipline.** Build-time Mermaid/ECharts to SVG, CSS-only motion with reduced-motion and print resets, no client runtime libraries.
- **Typed, test-enforced trilingual parity.** Shape and array-length equality across dictionaries; banned-word and editorial-policy tests; banned claim words ("proven", "battle-tested", "single source of truth", "DNX", prices, dates) enforced in the artifact layer.
- **Editorial honesty as a differentiator.** No fake logos, no invented metrics, "what it is not" section, fixed-scope promises. This restraint is a trust asset; the case study below was written under the same rules.
- **Ungated, genuinely useful resources**, branded and localised.
- **Accessibility posture:** skip link, axe zero-serious budget, focus-visible, reduced-motion.

---

## 3. Scorecard (confirms the pre-document, with two adjustments)

Scores 1-5, 5 = market-leading for a founder-led boutique.

| Dimension | Score | Comment |
|---|---:|---|
| Technical foundation | 5 | Unchanged. The gaps are operational, not architectural |
| Brand and visual craft | 4 | Unchanged; the `github.io` origin and Gmail address remain the drag |
| Positioning clarity | 3 | Unchanged; multiple front doors still compete |
| Content depth | 3 | Unchanged; three good articles is a start |
| Proof and credibility | **2 → 3** | First real engagement note shipped in this change set; two more engagement notes would take it to 4 |
| Conversion and lead capture | 2 | Unchanged; one form, no lifecycle, no lead magnet |
| Measurement and GTM ops | 1.5 | Unchanged; analytics dormant pending account-level actions |
| Distribution | 1 | Unchanged |
| Product storytelling | 3 | **Improves indirectly:** the case study makes the AWS-native lane concrete with a real architecture |
| i18n integrity | **4 → 4.5** | New dimension. Parity is test-enforced, but hard-coded strings exist (section 4d); fixed for the CTA band in this change set, remaining ones listed as P1 |
| **Overall** | **2.7** | The first proof asset moves the needle; measurement activation moves it next |

---

## 4. Findings

Each finding: what, where, impact, fix, effort. Items marked **[new]** are not in the pre-document.

### (a) Content and positioning

1. **No client proof** (the pre-document's P0 #4). Fixed for one engagement by this change set; the pattern for the next two notes now exists.
2. **Resources hub has no hero CTA** — the only page in the site without one. Fix: add the standard "start a conversation" hero button. Effort: 15 min.
3. **Insights hub is a bare card list** — no category navigation, no newsletter capture at the end of articles. Fix: defer to the MDX migration; add an inline email capture per the pre-document's no-popup policy.
4. **Product page is abstract** — no screenshots, no demo, no worked example. The case study's architecture figure and delivery narrative are the first concrete evidence. Fix: screenshots and a 90-second walkthrough remain P1 (pre-document §2.3 item 5).
5. **No industry, location or comparison pages**; the Australia-LatAm corridor narrative exists only as mention. P1/P2 per the pre-document.
6. **Gmail + `github.io` origin.** Account-level; pre-document P0 #1.

### (b) Conversion and CTA paths

1. **CTA sprawl.** "Start a conversation", "Discuss an audit", "Explore the audit", "Talk to the founder", "See the lab" compete across pages. The pre-document's recommendation stands: one primary CTA (book a 20-minute fit call once Cal.com is live), one secondary (the readiness scorecard once built). Not addressed in this change set except that **the case study ends with the standard CTA band, adding proof to every funnel it touches**.
2. **The thank-you page is a dead end.** Fix: link the case study and the resources hub as next steps. Effort: 30 min (dictionary copy ×3).
3. **The booking card fallback** scrolls to `#contact-form` on the contact page itself, which reads as a no-op there. Fix: once `NEXT_PUBLIC_CAL_LINK` is set the card opens the scheduler; until then, leave as is and set the variable.
4. **Form lacks qualification fields** the pre-document recommends ("What prompted you to reach out now?", "Which outcome matters most?"). Effort: ~2 h with tests; do together with the CRM webhook when Attio exists.

### (c) SEO, structured data, AEO

1. **`Article` schema sets `dateModified = datePublished`** and there is no author page. **[new]** Fix: compute a real modified date at edit time (manual field is fine at this volume) and add the founder author page with `sameAs` (P1). The new case-study schema follows the article pattern.
2. **No FAQPage schema anywhere.** Deliberate per the release plan, and the artifact test actively bans emitting it, so this is a policy decision, not a gap. Keep as is unless the policy changes; AI engines parse visible FAQ text regardless.
3. **Service OG images are inconsistent** **[new]**: only agentic-ai has custom cards; audit, data-platforms and ai-ml fall back to the generic locale card. Fix: three cards in `scripts/prepare-images.mjs` (the case-study cards added there show the pattern). Effort: 30 min.
4. **No `llms.txt`, RSS/JSON feed.** P1 per the pre-document; natural moment is the MDX migration.
5. **`personSchema` lost `sameAs`** when personal profiles were removed (commit `42daf8d`). **[new]** The company LinkedIn remains in `organizationSchema.sameAs`, so the entity is not orphaned, but the founder entity has no external links. Fix: author page (P1) restores E-E-A-T without exposing personal profiles.
6. **Sitemap `lastModified` is always build time** for every URL, including legal pages marked yearly. Cosmetic; acceptable at this scale.

### (d) i18n integrity **[new section]**

Parity itself is excellent. The issues are hard-coded strings outside the dictionaries:

| Where | Issue | Fix |
|---|---|---|
| `components/ui/CtaBand.tsx:52` | `Sydney · Brasil · América Latina` rendered on **all** locales (English pages show Portuguese spellings) | **Fixed in this change set:** localised via the `common` block in each dictionary |
| `components/ui/LaneSolutionCarousel.tsx` | "Swipe or use the tabs", "Data foundation", "Complete solution" in English on PT/ES pages | Move to `product` block ×3 dictionaries. Effort: 30 min |
| `components/ui/StampedRepository.tsx` | "customer/repository", "stamped release" English-only | Same. Effort: 15 min |
| `components/ui/Breadcrumbs.tsx` | `aria-label="Breadcrumb"` untranslated | Minor; acceptable (ARIA label conventions vary) |
| Hero tickers (PT/ES) | "apply: 22/22 etapas verdes" keeps the English command "apply"; "runbook" likewise | Rewrite the three lines per locale with translated verbs. Effort: 15 min |

### (e) UX and design

1. **Home page is 11 sections and now gains a 12th** (the case-study band). It is placed between the product teaser and the founder section so the proof lands before the personality. If it feels heavy, the next edit should be consolidation, not addition.
2. **Every page ends with the same CtaBand.** Deliberate consistency, but combined with CTA sprawl it flattens hierarchy. Revisit with the single-front-door decision.
3. **404 offers only Home + Services.** Fix: add the case study, resources and contact. Effort: 20 min.
4. **No WhatsApp path for LatAm visitors.** The pre-document's posture (opt-in, Business App first) is sensible; defer.

### (f) Performance and quality

1. **Every page was shipping the entire locale dictionary in its RSC payload.** Root cause found during the case-study work: `Header` passed the full `SiteContent` object into the `'use client'` `DesktopNav` and `MobileNav`, so every page serialised the whole dictionary (all page copy, legal text, everything) twice into its HTML. **Fixed in this change set:** the client boundary now receives only the small `nav` label object. Result: home 266 → 183 KB (lighter than before the case-study band was added), product pages 420 → 330 KB, and the 400 KB artifact budget holds with room to spare. This was the real driver behind the pre-document's "248 KB home HTML" concern.
2. **Lighthouse CI covers 4 URLs, 1 run, non-blocking.** Fine for now; consider adding `/products/data-foundation/` and one PT page.
3. **Coverage ratchet covers a small include list** (dictionaries excluded, pages covered via E2E/artifact). Acceptable trade; the case-study content is covered by the same parity and artifact tests as everything else.

### (g) Stale or half-finished

1. **`docs/GTM-PRE-DOCUMENT.md` is a draft with 8 open decisions** (section 7 there). This assessment does not decide them; it sequences them.
2. **Account-level actions not started:** Pages source switch (urgent), PostHog, Search Console, Bing, Cal.com. `docs/NEXT-ACTIONS.md` is the runbook; ~1 hour total.
3. **`FigureDiagram` + `pipeline-flow.svg` unused by any page** **[new]**. Resolved: the case study uses the pipeline for its architecture figure, so the open item "article figures" from the release plan is partially closed.
4. **Stale comment** in `lib/i18n/routes.ts` ("product page ships in English first" vs `productLocales = [...locales]`). **Fixed in this change set** while adding the case-study routes.
5. **Lab disclaimer** says client work is confidential "unless we have written permission". With one case study live, add a cross-link from the Lab page to the case study hub so the disclaimer points somewhere. P1, 15 min.

---

## 5. Improvement roadmap (consolidated and sequenced)

**P0 — this week (code done in this change set marked ✅)**

| # | Item | Type | Effort |
|---|---|---|---|
| 1 | ✅ First anonymised engagement note, trilingual, with architecture figure, schema, OG cards, hub + detail routes | Code | Done |
| 2 | ✅ CtaBand localisation, stale routes comment, case-study integration into home/footer/sitemap/tests | Code | Done |
| 3 | Switch Pages source to GitHub Actions | Account | 2 min |
| 4 | Activate PostHog, Search Console, Bing, Cal.com | Account | ~1 h |
| 5 | Founder decision: single front door (Readiness Sprint) + one primary CTA | Strategy | — |

**P1 — next 30 days**

1. Fix remaining hard-coded i18n strings (carousel, repository section, tickers).
2. Custom OG cards for audit, data-platforms, ai-ml.
3. Second and third engagement notes (one per market: one Australian, one LatAm corridor).
4. Engagement guide ("how we scope, price and deliver") and security/trust page.
5. Product screenshots + 90-second walkthrough; Lab-to-case-study cross-link.
6. Founder author page with `sameAs`; real `dateModified` on articles.
7. Thank-you next steps; 404 route additions.
8. `llms.txt` + RSS/JSON feed (or fold into the MDX migration).

**P2 — next 90 days**

Readiness Scorecard, MDX migration, industry/location/comparison pages, newsletter, partner kit, benchmark v0.5 — unchanged from the pre-document.

---

## 6. The first engagement note (case study)

### 6.1 Why

The pre-document's P0 #4: "Create three honest, anonymised engagement notes... situation → intervention → evidence → what changed, with client names withheld." This change set delivers the first, from a real, completed engagement.

### 6.2 The engagement (internal summary; the public page is anonymised)

An Australian financial services company offering working-capital and lending products to small and medium businesses, operating in Australia and the United States. It had **no data team**. Information lived in **four operational systems** (a cloud lending platform, two regional lending databases, and a product catalogue) plus spreadsheets. Reporting was manual, metrics had no shared definitions, and leadership had no single view of exposure across products and regions.

The delivered solution was a complete governed data platform: ingestion from all four sources into a medallion warehouse (bronze raw, silver conformed, gold star schema) on Amazon Redshift, modelled in dbt with SCD2 dimensions, incremental facts, reconciliation checks and CI quality gates; infrastructure as code in Terraform; and a semantic layer exposed through a read-only MCP server so that an AI assistant answers from governed metrics without ever writing SQL.

### 6.3 Framing decision (recorded deliberately)

The engagement predates the productised `data-foundation` offering. The public case study presents it as what it structurally is: **a governed data lakehouse delivered as code, in the client's own AWS account, matching the AWS-native lane and agentic BI layer of data-foundation** (Redshift, dbt, Terraform, quality gates, read-only assistant on governed metrics).

Guardrails applied so the page survives scrutiny and the site's own editorial tests:

1. **The client is never named.** Industry and regional descriptors only; no client-identifying product or system names.
2. **Every architectural claim is true to the delivery.** The stack described is the stack that was built.
3. **No invented outcome metrics.** Numbers cited are counts from the delivered codebase (models, sources, tests); business outcomes are described qualitatively, not quantified.
4. **Site policy intact:** no prices, no availability dates, no banned claim words, no testimonials, no logos.
5. **Internal docs stay honest:** this section records the reframing so the claim is auditable by us.

### 6.4 What was added

| Piece | Detail |
|---|---|
| Routes | `/case-studies/` hub + detail in all three locales (EN/PT/ES), hreflang, sitemap, breadcrumbs |
| Content | New typed `caseStudies` block in the three dictionaries, parity-tested like everything else |
| Architecture figure | `content/diagrams/case-study-architecture.mmd`, rendered at build time by the existing Mermaid pipeline (uses the previously unused `FigureDiagram`) |
| Schema | `Article` JSON-LD per case-study page with founder author and social image |
| OG cards | `public/og/case-studies/lender-{en,pt,es}.png` via `scripts/prepare-images.mjs` |
| Discovery | Primary navigation item (desktop and mobile), hub link in the footer, teaser band on the home page (between product and founder), OG images, sitemap entries |
| Tests | Route parity auto-coverage, plus new expectations in the routes/i18n unit suites and the E2E route smoke list; sitemap grows 51 → 57 URLs (runbook expectations updated) |

### 6.5 Next case studies

The module is built for three. Notes two and three should follow the same rules; one should be LatAm-corridor work to make the trilingual claim concrete.

---

## 7. Decisions still needed (founder)

Unchanged from the pre-document section 7, restated in priority order with what unblocks them:

1. **Pages source → GitHub Actions** (2 min, removes the README window on every push).
2. **Measurement activation** (PostHog/GSC/Bing/Cal.com, ~1 h) so the case study's funnel is observable.
3. **Single front door** (Readiness Sprint absorbs the audit; header CTA becomes "Book a fit call").
4. **Domain and branded email** (biggest trust jump after proof).
5. **Framing policy for future engagement notes** (confirm section 6.3 guardrails as standing policy).

---

## Appendix — verification

Run after this change set (2 December 2026, all green):

| Gate | Result |
|---|---|
| Typecheck + lint | Pass |
| Unit + coverage | 118/118, coverage above the ratchet |
| Static build | 63 HTML files, all six case-study routes emitted |
| Sitemap | 57 URLs (51 + hub and detail in three locales), hreflang alternates intact |
| Artifact contracts | 53/53, including the 400 KB page-weight budget |
| Site integrity | All internal links, canonicals and hreflang pass |
| Browser E2E + axe | 76/76 (Chromium + mobile Chrome, zero serious or critical violations) |

Page weights after the client-boundary fix: home 183 KB, product pages 323 to 330 KB, case-study hub 150 KB, case-study detail 180 KB.

Two operational notes:

1. `npm run diagrams` re-rendered `public/diagrams/pipeline-flow.svg` alongside the new `case-study-architecture.svg`. The regenerated SVG passes the artifact checks (valid markup, description present, manifest shas match); commit both.
2. On WSL, E2E must run through `npm run test:e2e` (the `with-playwright-libs.sh` wrapper), not bare `npx playwright test`, or Chromium fails to launch with missing shared libraries.
