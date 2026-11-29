# Mímir Software Factory

Trilingual marketing site for **Mímir Software Factory**, a founder-led data and AI engineering practice working across Australia and Latin America.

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
```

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
  schema.ts             Organization, Service, FAQ, Article, Breadcrumb JSON-LD
  seo.ts                Metadata + hreflang helpers
  site.ts               URL, email, form, calendar, analytics settings
assets/brand/           Original logo source and transparent mark source
public/                 Icons, OG images, 404 page
scripts/                Image generation + post-build verification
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

### Pricing policy

The site intentionally contains **no prices, currencies, “from” amounts or price schema**. Every engagement is described by scope, deliverables and process; the fee is quoted in a written proposal after a 20-minute call.

If this policy changes, update the copy, the audit FAQ, and `lib/schema.ts` together.

## Brand assets

Brand palette: deep navy `#061225`, brand blue `#155EEF`, silver `#F5F8FC`, white `#FFFFFF`.

The supplied source image is at `assets/brand/mimir-icon-source.jpg`. The background-removed mark is `assets/brand/mimir-mark-source.png`.

Regenerate the favicons, mark variants and OG images:

```bash
npm run images
```

This uses `sharp` and writes:

- `public/brand/mimir-mark*.png` and `.webp`
- `public/icons/*` and `public/favicon.ico`
- `app/icon.png`
- `app/apple-icon.png`
- `public/og/{en,pt,es}.png`

The source art is a JPEG screenshot of a transparency checkerboard; the transparent mark was extracted once and committed. If you replace the source art, regenerate the transparent PNG before running the script.

## Environment

Copy `.env.example` to `.env.local` for local overrides. Public variables are inlined at build time.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, hreflang and sitemap |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Displayed contact email |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Contact form endpoint |
| `NEXT_PUBLIC_CAL_LINK` | Optional Cal.com booking URL |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional Plausible analytics domain |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |

Formspree is used because GitHub Pages cannot run server-side form handlers. The form includes a honeypot, client-side validation, a consent checkbox and a real error path. It redirects to the localized thank-you page on success.

Analytics is disabled unless `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set. Plausible is cookieless, so no cookie banner is required.

## Deployment

The GitHub Actions workflow is `.github/workflows/nextjs.yml`.

On a push to `main` it:

1. installs dependencies with `npm ci`;
2. runs lint, typecheck and the static build;
3. uploads `./out` as the Pages artifact;
4. deploys to GitHub Pages.

Requirements in the repository settings:

- **Settings → Pages → Build and deployment → Source:** GitHub Actions
- **Settings → Actions → General:** actions enabled
- Optional repository variables for `NEXT_PUBLIC_CAL_LINK`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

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

The founder-led story, reference architectures and process guarantees are the proof until real case studies exist.
