# Mímir Software Factory

Trilingual marketing site for **Mímir Software Factory**, a senior data and AI engineering practice working across Australia and Latin America.

- **English:** `/`
- **Portuguese (pt-BR):** `/pt/`
- **Spanish (es-419, Latin America):** `/es/`

The site is a static Next.js export deployed to GitHub Pages.

## Stack

- Next.js 16 (App Router, static export)
- React 19
- Tailwind CSS 4 (CSS-first theme in `app/globals.css`)
- TypeScript
- Lucide icons
- Sharp for one-off brand asset generation
- Mermaid and ECharts rendered to SVG at build time (no client runtime)
- ExcelJS for the branded resource workbooks
- Vitest and Testing Library for unit and component tests
- Playwright and axe-core for browser and accessibility tests
- Husky and lint-staged for local quality gates

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

To preview the static export locally:

```bash
npm run build
npx serve out
```

Node 22 is the current target (`.node-version` and the CI workflow). Next.js 16 requires Node 20.9+.

```bash
npm run lint
npm run typecheck
npm run build
npm run check:site
npm run icons       # curated Iconify packs and marquee logos
npm run diagrams    # Mermaid sources to SVG
npm run charts      # ECharts specs to SVG
npm run resources   # Markdown sources to Excel workbooks
```

To run the full quality gate locally:

```bash
npm run verify       # types, lint, unit, build, site checks, artifact
npm run verify:full  # plus browser E2E and axe
```

See [docs/QUALITY-GATES.md](./docs/QUALITY-GATES.md) for the five layers, the
pre-commit and pre-push flows, coverage thresholds and bypass options,
[tests/README.md](./tests/README.md) for test conventions,
[docs/SHORT-TERM-IMPLEMENTATION-PLAN.md](./docs/SHORT-TERM-IMPLEMENTATION-PLAN.md)
for the active release plan, and
[docs/GTM-PRE-DOCUMENT.md](./docs/GTM-PRE-DOCUMENT.md) for the pre-GTM website
assessment, resource and marketing strategy.

`npm run build` runs `next build` and then `scripts/postbuild.mjs`, which:

- writes `out/.nojekyll` so GitHub Pages serves `_next` assets;
- copies the trilingual `public/404.html` to `out/404.html`;
- verifies the required export files exist.

## Project structure

```
app/
  (en)/                 English routes at the root
  pt/                   Portuguese routes
  es/                   Spanish routes
  globals.css           Tailwind 4 theme and shared styles
  sitemap.ts            All locales + hreflang alternates
  robots.ts
  manifest.ts
components/
  layout/               Header, footer, language switcher, mobile nav
  pages/                Shared page templates per locale
  ui/                   Buttons, cards, headings, FAQ, breadcrumbs
  forms/                Contact form, booking card
  diagrams/             Inline SVG reference diagrams
  seo/                  JSON-LD renderer
lib/
  i18n/
    config.ts           Locale metadata
    routes.ts           Localized route map + article slugs
    types.ts            SiteContent contract
    dictionaries/       en.ts, pt.ts, es.ts
  schema.ts             Organization, Person, Service, Article, Breadcrumb JSON-LD
  seo.ts                Metadata + hreflang helpers
  site.ts               URL, email, form, calendar, analytics and verification settings
assets/brand/           Original logo source and transparent mark source
assets/icons/           Generated curated Iconify packs
content/diagrams/       Mermaid sources and generated manifest
content/charts/         ECharts specs and generated manifest
public/diagrams/        Generated diagram SVGs
public/charts/          Generated chart SVGs
public/founder/         Optional founder photo (profile.webp/jpg/jpeg/png)
public/resources/       Markdown sources and generated Excel workbooks
public/                 Icons, OG images, 404 page
scripts/                Image generation, diagrams, charts, workbooks, security and pre-commit helpers
tests/
  lib/                  Unit tests for routes, schema, SEO, articles, copy and diagrams
  components/           jsdom component tests
  artifact/             Contracts over the built out/ directory
  e2e/                  Playwright journeys, motion, mobile and axe checks
  support/              Static server mirroring GitHub Pages
docs/                   Setup, quality gates, diagram authoring and release plan
ops/upptime/            Uptime monitoring configuration
```

## Editing content

All page copy lives in the three typed dictionaries:
- `lib/i18n/dictionaries/en.ts`
- `lib/i18n/dictionaries/pt.ts`
- `lib/i18n/dictionaries/es.ts`

They share the `SiteContent` contract in `lib/i18n/types.ts`. TypeScript will fail the build if a locale is missing a field.

When adding a page:

1. Add the route to `lib/i18n/routes.ts` for all three locales.
2. Add the page component in `components/pages/`.
3. Add thin route files in `app/(en)/`, `app/pt/`, and `app/es/`.
4. Add the route to `app/sitemap.ts` if it should be indexed.
5. Add localized metadata through `pageMetadata()` in `lib/seo.ts`.
6. Test the language switcher on that page.

### Articles

Article slugs are defined in `lib/i18n/routes.ts` (`articleSlugs`) and must match the `slug` values in each dictionary. The article pages use `generateStaticParams` and `dynamicParams = false`.

If you add or remove articles, update:

- `articleSlugs` in `lib/i18n/routes.ts`
- the `articles` arrays in all three dictionaries
- `articleRouteKeys` in `lib/article.ts` if the number of articles changes

### Case studies

Case studies are engagement notes: the situation, the intervention, the evidence
and what changed, anonymised. The slugs live in `caseStudySlugs` in
`lib/i18n/routes.ts` and the content in the `caseStudies` block of each
dictionary. `lib/case-study.ts` maps array position to the route key, like
articles. The architecture figure renders from
`content/diagrams/case-study-architecture.mmd` via `npm run diagrams`, and the
social cards are generated by `npm run images` into
`public/og/case-studies/`.

Rules enforced by the existing tests apply to case studies too: no client
names, no invented business metrics, no prices, no em or en dashes. Counts
cited must be counts of delivered artefacts.

### Resources

The resource hub lives at `/resources/`, `/pt/recursos/` and `/es/recursos/`.
The Markdown files in `public/resources/{en,pt,es}/` are the trilingual source
of truth. `npm run resources` builds the branded Excel workbooks beside them
and the page links only to the `.xlsx` files. The metadata (titles,
descriptions, formats) lives in the `resources` block of each dictionary. To
add a resource:

1. Add the Markdown file to all three `public/resources/<locale>/` folders.
2. Add the matching entry to `resources.items` in all three dictionaries.
3. Keep the `slug` identical across locales; the page builds the download path.
4. Run `npm run resources` and commit the generated workbooks.

Diagram and chart authoring is documented in
[`docs/diagrams.md`](./docs/diagrams.md).

### Pricing policy

The site intentionally contains **no prices, currencies, “from” amounts or price schema**. Every engagement is described by scope, deliverables and process; the fee is quoted in a written proposal after a 20-minute call.

If this policy changes, update the copy, the audit FAQ, and `lib/schema.ts` together.

## Brand assets

Brand palette: deep navy `#061225`, brand blue `#155EEF`, silver `#F5F8FC`, white `#FFFFFF`.

The supplied source image is at `assets/brand/mimir-icon-source.jpg`. The background-removed mark is `assets/brand/mimir-mark-source.png`.

Regenerate the favicons, mark variants, locale OG images and per-article OG cards:

```bash
npm run images
```

This uses `sharp` and writes:

- `public/brand/mimir-mark*.png` and `.webp`
- `public/icons/*` and `public/favicon.ico`
- `app/icon.png`
- `app/apple-icon.png`
- `public/og/{en,pt,es}.png`
- `public/og/articles/*-{en,pt,es}.png`
- `public/og/agentic-ai-{en,pt,es}.png`

### Founder photo

Put the original photo at `assets/team/leandro.png` (`.jpg`, `.jpeg` and
`.webp` are also accepted) and run:

```bash
npm run founder
```

This crops it to a 640x640 WebP at `public/founder/profile.webp`.
`FounderAvatar` detects that file at build time and replaces the `LA` monogram on
the home and about pages. If the file is absent, the monogram stays.
The older `assets/founder/profile.*` names are still accepted as a fallback.

The source art is a JPEG screenshot of a transparency checkerboard; the transparent mark was extracted once and committed. If you replace the source art, regenerate the transparent PNG before running the script.

## Environment

Copy `.env.example` to `.env.local` for local overrides. Public variables are inlined at build time.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, hreflang and sitemap |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Displayed contact email |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Contact form endpoint |
| `NEXT_PUBLIC_CAL_LINK` | Optional Cal.com booking URL |
| `NEXT_PUBLIC_POSTHOG_KEY` | Optional PostHog project key; analytics is disabled when empty |
| `NEXT_PUBLIC_POSTHOG_HOST` | PostHog host, defaults to `https://eu.i.posthog.com` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` value |

Formspree is used because GitHub Pages cannot run server-side form handlers. The form includes a honeypot, client-side validation, a consent checkbox and a real error path. It redirects to the localized thank-you page on success.

Analytics is disabled unless `NEXT_PUBLIC_POSTHOG_KEY` is set. PostHog runs with
`cookieless_mode: 'always'` and `person_profiles: 'never'`, so no cookies or local
storage are written and no person profiles are created. Only the explicit
`data-track` events are captured (`booking_click`, `contact_submit_button`,
`resource_download`, navigation CTAs, language switches and article reads).

Before analytics will record anything, enable **cookieless tracking** in PostHog
under **Settings → Project → Web analytics**. Without that project setting PostHog
silently discards cookieless events.

## Required setup

The repository is complete without the following items, but these accounts and
settings unlock analytics, search verification, the real founder photo and the
cleanest deployment path. The full step-by-step guide is
[docs/REQUIRED-SETUP.md](./docs/REQUIRED-SETUP.md).

1. PostHog project plus the **Enable cookieless tracking** project setting.
2. Google Search Console verification token.
3. Bing Webmaster Tools verification token.
4. Founder photo at `assets/founder/profile.png`, processed with `npm run founder`.
5. GitHub Pages source set to **GitHub Actions**.

## Deployment

The GitHub Actions workflow is `.github/workflows/nextjs.yml`.

On a push to `main` it:

1. installs dependencies with `npm ci`;
2. verifies registry signatures (advisory) and blocks high or critical production advisories;
3. runs typecheck, lint and the unit suite with coverage;
4. builds the static export;
5. checks internal links, canonicals, hreflang, sitemap and the built artifact;
6. runs Chromium E2E and axe checks;
7. runs Lighthouse CI and the published-size budget;
8. uploads `./out` as the Pages artifact and deploys it.

Pull requests run the same gates but do not deploy.

Requirements in the repository settings:

- **Settings → Pages → Build and deployment → Source:** GitHub Actions
- **Settings → Actions → General:** actions enabled
- Optional repository variables for `NEXT_PUBLIC_CAL_LINK`, `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`

> Keep **Settings → Pages → Source** on **GitHub Actions**. If it is left on
> "Deploy from a branch", GitHub also runs a Jekyll build that briefly publishes the
> repository README after every push, before the Actions deployment replaces it.

## Uptime monitoring

`ops/upptime/.upptimerc.yml` contains a ready-to-use Upptime configuration for the
three locale homepages. Upptime runs in its own repository:

1. Create a repository from the Upptime template under the `mimir-software-factory`
   organisation.
2. Copy `ops/upptime/.upptimerc.yml` into it.
3. Enable GitHub Pages for that repository.

It checks every five minutes and opens a GitHub issue when a site is down.

If Pages is not already enabled, the workflow will fail with a `Not Found` error from `configure-pages`. Enable Pages manually first; `enablement: true` requires a token other than the default `GITHUB_TOKEN`, so the workflow does not try to enable it automatically.

The site currently deploys to `https://mimir-software-factory.github.io`. To move to a custom domain later:

1. Add the domain to Pages and create a `CNAME` file in `public/`.
2. Update `NEXT_PUBLIC_SITE_URL`.
3. Update `NEXT_PUBLIC_CONTACT_EMAIL` to a branded address.
4. Add a redirect from the old `github.io` URL where possible (GitHub Pages does not support server-side redirects; use a client-side landing page if needed).

## Translation notes

- English is the source of truth.
- Portuguese is written in Brazilian Portuguese (`pt-BR`).
- Spanish is neutral Latin American Spanish (`es-419`), using `tú`, “agendar”, “propuesta” and “honorarios”.
- “Sydney” is used in all three languages for search and brand consistency.
- Keep the glossary consistent: audit → auditoria / auditoría, data platform → plataforma de dados / plataforma de datos, deliverables → entregáveis / entregables, handover → transição / transición.
- Do not publish raw machine translation. Review each locale before release, especially legal pages.

## Legal

The privacy policy and terms are drafts based on Australian, Brazilian and general Latin American requirements. They should be reviewed by a qualified lawyer before the site is used commercially.

## What is intentionally not here

- No public pricing.
- No fake client logos, testimonials or aggregate ratings.
- No invented metrics.
- No stock “team” photography.
- No chatbot.
- No client-side redirects based on IP or browser language.

Reference architectures, process guarantees and anonymised engagement notes are the proof of delivered work.
