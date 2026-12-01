# Required setup and accounts

This document is the complete checklist for the items that cannot be committed
to the repository: accounts, verification tokens, the founder photo and the
GitHub Pages source setting.

Everything here is optional for the site to build. Each item unlocks one
capability, and the site degrades gracefully while it is missing.

| # | Item | Unlocks | Where the value goes |
|---|---|---|---|
| 1 | PostHog project | Traffic analytics and CTA funnels | `NEXT_PUBLIC_POSTHOG_KEY` |
| 2 | Google Search Console | Indexing status, queries, sitemap submission | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
| 3 | Bing Webmaster Tools | Bing and Copilot indexing | `NEXT_PUBLIC_BING_SITE_VERIFICATION` |
| 4 | Founder photo | Real portrait instead of the `LA` monogram | `assets/founder/profile.png` |
| 5 | Pages source | Removes the transient Jekyll/README window | Repository setting |
| 6 | Cal.com link (optional) | Direct booking card | `NEXT_PUBLIC_CAL_LINK` |

Status at the time of writing: items 1 to 6 are **not configured**. The site
works without them, but analytics, search verification, the real photo and the
cleanest deployment path stay inactive.

---

## How configuration reaches the build

The site is a static Next.js export. `NEXT_PUBLIC_*` values are **inlined at
build time**, not read at runtime. Changing a value requires a new deployment.

### GitHub Actions (production)

1. Open the repository on GitHub.
2. Go to **Settings → Secrets and variables → Actions**.
3. Select the **Variables** tab (not Secrets; these values are public).
4. Choose **New repository variable**.
5. Enter the exact name from the table above and paste the value.
6. Save, then re-run the deployment from **Actions → Deploy Next.js site to Pages → Run workflow**, or push any commit to `main`.

The workflow already maps each variable into the build:

```yaml
NEXT_PUBLIC_POSTHOG_KEY: ${{ vars.NEXT_PUBLIC_POSTHOG_KEY }}
NEXT_PUBLIC_POSTHOG_HOST: ${{ vars.NEXT_PUBLIC_POSTHOG_HOST }}
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: ${{ vars.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }}
NEXT_PUBLIC_BING_SITE_VERIFICATION: ${{ vars.NEXT_PUBLIC_BING_SITE_VERIFICATION }}
NEXT_PUBLIC_CAL_LINK: ${{ vars.NEXT_PUBLIC_CAL_LINK }}
```

### Local development

Copy `.env.example` to `.env.local` and fill the same names. Restart
`npm run dev` after editing. Never commit `.env.local`.

---

## 1. PostHog analytics

### Why

The site already emits explicit events through `data-track` attributes:
hero and header CTAs, booking clicks, the contact submit button, language
switches, article reads and resource downloads. Without a project key,
`components/analytics/Analytics.tsx` renders nothing and the events are
dropped silently.

### Create the project

1. Sign up at <https://posthog.com> (the free tier is enough for a marketing
   site).
2. Create an organisation and a project named `Mimir website`.
3. Choose the **EU cloud** if most traffic is in Europe or Brazil, otherwise
   **US cloud**. The code defaults to `https://eu.i.posthog.com`.
4. Open **Settings → Project → General** and copy the **Project API key**
   (starts with `phc_`). This is a public client key, not a personal token.

### Enable cookieless tracking

This step is required. PostHog discards cookieless events when the project
setting is off.

1. Open **Settings → Project → Web analytics**.
2. Turn on **Enable cookieless tracking**.
3. Save.

The site calls PostHog with:

```js
posthog.init(key, {
  cookieless_mode: 'always',
  person_profiles: 'never',
  capture_pageview: true,
  capture_pageleave: false,
  autocapture: false,
  disable_session_recording: true,
  respect_dnt: true,
})
```

No cookies or local storage are written, no person profiles are created and no
session recordings are captured. Check `components/analytics/Analytics.tsx`
before changing these options.

### Configure the variables

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_POSTHOG_KEY` | `phc_...` from the project |
| `NEXT_PUBLIC_POSTHOG_HOST` | `https://eu.i.posthog.com` or `https://us.i.posthog.com` |

### Verify

1. Redeploy.
2. Open the site in a private window and click a primary CTA.
3. In PostHog, open **Activity → Live events**. You should see `$pageview` and
   the custom event (`hero_primary`, `header_cta`, `resource_download`, ...).
4. In the browser DevTools, confirm there is **no** `ph_..._posthog` cookie and
   no PostHog entry in `localStorage`.

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| No events at all | Key missing or build not redeployed | Check the variable and re-run the workflow |
| Ingestion warning about cookieless | Project toggle off | Enable cookieless tracking in PostHog |
| Events but no sessions | Session recording is intentionally off | Expected |
| Consent banner appears | Another script sets cookies | Search for third-party scripts |

---

## 2. Google Search Console

### Why

Search Console is the only source of truth for indexing, queries, Core Web
Vitals field data and sitemap errors. Without verification the site can be
indexed, but you cannot see or fix problems.

### Add the property

1. Open <https://search.google.com/search-console>.
2. Choose **Add property → URL prefix**.
3. Enter exactly `https://mimir-software-factory.github.io/` (including the
   trailing slash).
4. Choose the **HTML tag** verification method.
5. Copy only the `content` value from the meta tag. It looks like
   `abc123...`.

### Configure the variable

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | The `content` value only |

The value is rendered on all three locale home pages through
`lib/root-metadata.ts`. Redeploy, then click **Verify** in Search Console.

### Submit the sitemap

1. In Search Console, open **Sitemaps**.
2. Submit `https://mimir-software-factory.github.io/sitemap.xml`.
3. The sitemap contains 51 URLs with `hreflang` alternates for `en-AU`,
   `pt-BR`, `es-419` and `x-default`.

### Verify

```bash
curl -s https://mimir-software-factory.github.io/ | grep -o 'google-site-verification[^>]*'
```

The command must print a tag with your token. Then confirm in Search Console
that the property is verified and the sitemap status is **Success**.

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Verification fails | Token includes the whole tag | Paste only the `content` value |
| Verification fails after redeploy | CDN cache | Wait 5 minutes and retry |
| Sitemap "Couldn't fetch" | Wrong URL or deployment not live | Open the sitemap URL in a browser |
| Only English pages indexed | Normal early on | Request indexing for `/pt/` and `/es/` |

---

## 3. Bing Webmaster Tools

### Why

Bing powers Bing search and Microsoft Copilot. Verification also lets you
submit the sitemap and see crawl errors.

### Add the site

1. Open <https://www.bing.com/webmasters>.
2. Sign in and choose **Add site**.
3. Enter `https://mimir-software-factory.github.io/`.
4. The fastest path is **Import from Google Search Console** if item 2 is done.
   Otherwise choose **HTML meta tag**.
5. Copy only the `content` value from the `msvalidate.01` tag.

### Configure the variable

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | The `msvalidate.01` content value |

Redeploy, then click **Verify**.

### Submit the sitemap

Submit `https://mimir-software-factory.github.io/sitemap.xml` under
**Sitemaps**.

### Verify

```bash
curl -s https://mimir-software-factory.github.io/ | grep -o 'msvalidate.01[^>]*'
```

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Verification fails | Used the Google token in the Bing variable | Use the `msvalidate.01` value |
| No data after a week | Low traffic | Expected for a new site |

---

## 4. Founder photo

### Why

The founder card currently shows an `LA` monogram. A real portrait is a trust
signal for a founder-led practice, and the layout already supports it without
code changes.

### Prepare the file

1. Use a square or near-square photo with the face centred.
2. At least 640×640 px, ideally 1000×1000 px or larger.
3. A neutral background works best with the navy card.
4. Save it as `assets/team/leandro.png` (`.jpg`, `.jpeg` and `.webp` are also
   accepted). The older `assets/founder/profile.*` names work as a fallback.

### Process it

```bash
npm run founder
```

This crops to a 640×640 WebP at `public/founder/profile.webp` using
`sharp`'s attention crop.

### Verify

1. Run `npm run build`.
2. Confirm the file exists: `ls -l public/founder/profile.webp`.
3. Open the home and about pages. The monogram is replaced by the photo.
4. Commit `public/founder/profile.webp`. The original in `assets/founder/` may
   stay out of the repository if you prefer.

### Fallback behaviour

`components/ui/FounderAvatar.tsx` checks for the file at build time. If it is
missing, the monogram renders and the build does not fail. This is intentional:
the site remains complete before the photo is available.

### Privacy

Only publish a photo you are comfortable showing publicly. Do not add EXIF
metadata with a home address; the processing step strips most metadata, but
check the source if that matters to you.

---

## 5. GitHub Pages source

### Why

Every push currently triggers **two** deployments:

1. a Jekyll branch build that publishes the repository README as the homepage;
2. the Next.js workflow that publishes the real static export.

The Next.js deployment finishes later and wins, but for roughly 60 to 120
seconds the site serves the README. This is the cause of the "live site is
incomplete" alert.

### Fix

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Save. No workflow change is needed.

### Verify

Push a trivial commit or run the workflow manually. In **Actions**, only
**Deploy Next.js site to Pages** should run. The `pages build and deployment`
run with the Jekyll steps should disappear.

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `deploy-pages` fails after switching | Pages was not enabled for Actions | Re-run the workflow once |
| Still see Jekyll runs | Setting saved on the wrong repository | Check the repository name |
| Site 404 after switching | Deployment still running | Wait for the workflow to finish |

Until this setting is changed, treat any check performed in the first two
minutes after a push as unreliable.

---

## 6. Optional: Cal.com booking

The contact page includes a booking card. When `NEXT_PUBLIC_CAL_LINK` is empty,
the card falls back to the contact form anchor, so nothing breaks.

1. Create the event type in Cal.com (20 minutes is enough for a first call).
2. Copy the public link, for example `https://cal.com/mimir-software-factory/intro`.
3. Add it as the repository variable `NEXT_PUBLIC_CAL_LINK`.
4. Redeploy and confirm the card opens the booking page.

Booking clicks are tracked as `booking_click` in PostHog when analytics is on.

---

## 7. Optional: branded email and custom domain

- **Branded email**: the contact address is currently
  `mimirsoftwarefactory@gmail.com`. When a domain exists, set
  `NEXT_PUBLIC_CONTACT_EMAIL` and update the Formspree destination if needed.
- **Custom domain**: `mimirsoftwarefactory.com` was unregistered at the time of
  writing. If you register it, add a `CNAME` file to `public/`, set
  `NEXT_PUBLIC_SITE_URL`, and update the canonical origin in the workflow. The
  site uses that value for canonical URLs, hreflang, sitemap and JSON-LD.

---

## Definition of done

Copy this list into the release checklist and tick each item once.

- [ ] PostHog project created and **cookieless tracking enabled**
- [ ] `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` set
- [ ] PostHog live events confirmed from production
- [ ] No PostHog cookies or local storage entries in DevTools
- [ ] Google Search Console property verified
- [ ] Sitemap submitted and status **Success**
- [ ] Bing Webmaster Tools property verified
- [ ] Bing sitemap submitted
- [ ] Founder photo committed at `public/founder/profile.webp`
- [ ] Home and about pages show the photo
- [ ] GitHub Pages source set to **GitHub Actions**
- [ ] No Jekyll `pages build and deployment` run after the next push
- [ ] Optional: `NEXT_PUBLIC_CAL_LINK` set and booking card checked

## Verification commands

```bash
# Every local gate, including the static build
npm run verify

# Plus Chromium E2E and axe
npm run verify:full

# Confirm the verification meta tags in production
curl -s https://mimir-software-factory.github.io/ | grep -E 'google-site-verification|msvalidate.01'

# Confirm the sitemap and robots policy
curl -s https://mimir-software-factory.github.io/sitemap.xml | grep -c '<loc>'
curl -s https://mimir-software-factory.github.io/robots.txt
```

## Rollback

All items are additive and reversible:

- Remove a repository variable and redeploy to disable that integration.
- Delete `public/founder/profile.webp` to return to the monogram.
- Switching the Pages source back to a branch restores the previous (slower
  and temporarily incorrect) behaviour; prefer fixing the Actions deployment.

See [QUALITY-GATES.md](./QUALITY-GATES.md) for the test and pre-commit layers.
