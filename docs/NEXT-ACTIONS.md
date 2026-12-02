# Short-term next actions

**Purpose:** the five account-level items that cannot be committed to the
repository, ordered by impact and effort. The site is live and complete
without them, but each item unlocks a capability that is currently inactive.

**Status:** the founder photo was added on 30 November 2026. The remaining four
account-level items are not started.

**Estimated total effort:** about 1 hour of active work, plus waiting time for
search engines to verify and index.

For the full reference, see [REQUIRED-SETUP.md](./REQUIRED-SETUP.md). This
document is the execution plan; that document is the manual.

---

## Priority order

| # | Action | Impact | Effort | Blocking? | Owner |
|---|---|---|---|---|---|
| 1 | Switch Pages source to GitHub Actions | Removes the 60 to 120 second window where the README replaces the site after every push | 2 min | Yes, do this first | Repository admin |
| 2 | Add the founder photo | Replaces the `LA` monogram with a real portrait on the home and about pages | 15 min | No | Founder |
| 3 | Create the PostHog project | Activates analytics, CTA funnels and download tracking | 30 min | No | Founder |
| 4 | Verify Google Search Console | Indexing status, queries, sitemap submission and Core Web Vitals field data | 20 min + waiting | No | Founder |
| 5 | Verify Bing Webmaster Tools | Bing and Copilot indexing, sitemap submission | 10 min | No | Founder |
| 6 | Optional: Cal.com link | Turns the booking card into a live scheduler | 10 min | No | Founder |
| 7 | Optional: branded email or domain | Replaces the Gmail address and the github.io origin | 1 to 3 hours | No | Founder |

**If you only do one thing:** switch the Pages source. It is the only item that
affects every future deployment and it explains the "live site is incomplete"
alerts.

---

## How to set repository variables

Every value in this document except the Pages setting and the photo is a
**repository variable**, not a secret. These values are public and are inlined
into the static build.

1. Open the repository on GitHub.
2. Go to **Settings → Secrets and variables → Actions**.
3. Select the **Variables** tab.
4. Choose **New repository variable**.
5. Enter the exact name and paste the value.
6. Save.
7. Re-run the deployment: **Actions → Deploy Next.js site to Pages → Run
   workflow**, or push any commit to `main`.

Variables are read at build time. Editing a variable does nothing until a new
deployment runs.

For local work, copy `.env.example` to `.env.local`, use the same names and
restart `npm run dev`.

---

## Action 1: switch the GitHub Pages source

### Why this is first

Each push currently triggers two deployments:

1. a Jekyll branch build that publishes the repository README as the homepage;
2. the Next.js workflow that publishes the real static export.

The Next.js deployment finishes about 60 to 120 seconds later and wins. During
that window, the site returns a 23 KB README page with `lang="en-US"`, no
navigation and no localized routes. This is what caused both
"live site is incomplete" alerts on 30 November 2026.

Switching the source removes the Jekyll build entirely. Subsequent actions in
this document then deploy cleanly.

### Steps

1. Open **Settings → Pages**.
2. Under **Build and deployment**, find **Source**.
3. Select **GitHub Actions**.
4. Save. There is no workflow change and no code change.

### Verify

1. Push a trivial commit or run the workflow manually.
2. Open **Actions**.
3. Confirm only **Deploy Next.js site to Pages** runs.
4. Confirm there is no `pages build and deployment` run containing
   `Pull ghcr.io/actions/jekyll-build-pages` or `Build with Jekyll`.
5. After the run finishes, confirm the live title is
   `Mímir Software Factory: Data & AI engineering`:

```bash
curl -s https://mimir-software-factory.github.io/ | grep -o '<title>[^<]*</title>'
```

### Acceptance criteria

- [ ] Pages source is **GitHub Actions**
- [ ] A push produces one deployment, not two
- [ ] The live homepage title is the Next.js title within 3 minutes of a push
- [ ] No Jekyll build runs on the next push

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `deploy-pages` fails after switching | Pages was not enabled for Actions | Re-run the workflow once |
| Still see Jekyll runs | Setting was changed on a different repository | Check the repository name in the URL |
| Site 404 after switching | Deployment still running | Wait for the workflow to finish |
| Workflow cannot upload artifact | Pages permissions missing | Confirm **Settings → Actions → General → Workflow permissions** allows read and write |

### Rollback

Switching back to **Deploy from a branch** restores the old behaviour,
including the README window. Do not roll back unless the Actions deployment is
broken; prefer fixing the workflow.

---

## Action 2: add the founder photo

### Why

The founder card on the home page and the about page currently shows the `LA`
monogram. A real portrait is a trust signal for a founder-led practice, and the
layout already supports it with no code changes.

### Prerequisites

- A square or near-square photo with the face centred.
- At least 640×640 px, ideally 1000×1000 px or larger.
- Permission to publish the photo.

### Steps

1. Save the original as `assets/team/leandro.png` (`.jpg`, `.jpeg` and
   `.webp` are also accepted). The older `assets/founder/profile.*` names work
   as a fallback.
2. Run the processing step:

```bash
npm run founder
```

3. Confirm the output:

```bash
ls -l public/founder/profile.webp
```

The file must be 640×640 WebP, usually between 20 and 80 KB.

4. Build and inspect the home page:

```bash
npm run build
grep -o '/founder/profile.webp' out/index.html | head -1
```

5. Commit `public/founder/profile.webp`. The original in `assets/team/` may
   stay in the repository so the crop can be regenerated later.

6. Push and confirm the photo appears on `/`, `/pt/`, `/es/` and `/about/`.

### Acceptance criteria

- [ ] `public/founder/profile.webp` exists and is 640×640
- [ ] The home and about pages show the photo, not `LA`
- [ ] The page still passes `npm run test:e2e`
- [ ] Alternative text `Leandro Alves` is present in the rendered HTML

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `No founder photo found` | File is not in `assets/founder/` | Move it there and rerun |
| Photo is cropped badly | Face is off-centre | Recrop the source with the face centred |
| Monogram still shows after deploy | Build ran before the file existed | Re-run the workflow |
| File is very large | Source was not processed | Run `npm run founder`, do not copy the original into `public/` |

### Rollback

Delete `public/founder/profile.webp` and redeploy. `FounderAvatar` falls back to
the monogram automatically.

---

## Action 3: create the PostHog project

### Why

The site already emits explicit events through `data-track`: hero and header
CTAs, booking clicks, contact submit, language switches, article reads and
resource downloads. Without a project key, these events are dropped.

### Prerequisites

- A PostHog account.
- About 30 minutes, including verification.

### Steps

1. Sign up at <https://posthog.com>.
2. Create an organisation and a project named `Mimir website`.
3. Choose **EU cloud** if most traffic is in Europe or Brazil, otherwise
   **US cloud**. The code defaults to the EU host.
4. Open **Settings → Project → General** and copy the **Project API key**
   (starts with `phc_`). This is a public client key.
5. **Enable cookieless tracking:** open **Settings → Project → Web analytics**,
   turn on **Enable cookieless tracking** and save. Without this setting,
   PostHog silently discards cookieless events.

This step is mandatory, not optional. The site runs with:

```js
cookieless_mode: 'always',
person_profiles: 'never',
autocapture: false,
disable_session_recording: true,
respect_dnt: true,
```

6. Add the repository variables:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_POSTHOG_KEY` | `phc_...` |
| `NEXT_PUBLIC_POSTHOG_HOST` | `https://eu.i.posthog.com` or `https://us.i.posthog.com` |

7. Re-run the deployment.

### Verify

1. Open the live site in a private window.
2. Click **Start a conversation**, then download a resource from `/resources/`.
3. In PostHog, open **Activity → Live events**.
4. Confirm you see `$pageview`, `hero_primary`, `resource_download` and the
   click on the contact page.
5. In DevTools → Application:
   - **Cookies:** there must be no `ph_<project>_posthog` cookie.
   - **Local storage:** there must be no PostHog entry.

6. Confirm the four privacy properties in the browser console:

```js
window.posthog?.get_config?.().cookieless_mode // "always" or undefined
```

If the project setting is off, PostHog shows an ingestion warning in the
project activity feed.

### Acceptance criteria

- [ ] PostHog project exists and the cookieless setting is on
- [ ] Both variables are set in GitHub Actions
- [ ] Live events show pageviews and custom events
- [ ] No cookies or local storage from PostHog
- [ ] No session recordings and no person profiles
- [ ] The consent-free posture matches the privacy policy

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| No events | Key missing or build not redeployed | Re-run the workflow |
| Event rejected with a cookieless warning | Project setting off | Enable cookieless tracking |
| Events but no sessions | Session recording is intentionally disabled | Expected |
| Events from your machine only | Ad blocker or DNT enabled | Test in a clean profile |

### Rollback

Delete `NEXT_PUBLIC_POSTHOG_KEY` and redeploy. `Analytics` renders nothing and
all `data-track` events become no-ops.

---

## Action 4: verify Google Search Console

### Why

Search Console is the only source of truth for indexing, queries, Core Web
Vitals field data and sitemap errors. The build already ships canonical URLs,
four hreflang alternates per page and a 57-URL sitemap; verification makes that
visible and actionable.

### Prerequisites

- A Google account.
- About 20 minutes, plus waiting time for verification and indexing.

### Steps

1. Open <https://search.google.com/search-console>.
2. Choose **Add property → URL prefix**.
3. Enter exactly `https://mimir-software-factory.github.io/`, including the
   trailing slash.
4. Choose the **HTML tag** method.
5. Copy only the `content` value from the meta tag. It is a long string such as
   `abc123...`, not the whole tag.
6. Add the repository variable:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | The `content` value only |

7. Re-run the deployment.
8. Return to Search Console and click **Verify**.

### Submit the sitemap

1. Open **Sitemaps**.
2. Submit `https://mimir-software-factory.github.io/sitemap.xml`.
3. Confirm the status becomes **Success** and 57 URLs are discovered.

### Verify

```bash
curl -s https://mimir-software-factory.github.io/ | grep -o 'google-site-verification[^>]*'
```

The tag must contain your token. Then confirm:

- the property is verified;
- the sitemap status is **Success**;
- **Page indexing** shows the three locale homes and service pages.

### Acceptance criteria

- [ ] Property verified with the HTML tag method
- [ ] `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` set
- [ ] Sitemap submitted and status **Success**
- [ ] All three locale homes are discovered
- [ ] No "Couldn't fetch" errors after 48 hours

### Expectations and troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Verification fails | The whole meta tag was pasted | Use only the `content` value |
| Verification fails after redeploy | CDN cache | Wait 5 minutes and retry |
| Only English pages indexed | Normal early on | Request indexing for `/pt/` and `/es/` |
| Sitemap "Couldn't fetch" | Wrong URL or deployment not live | Open the sitemap in a browser |
| No queries after a week | Low traffic | Expected for a new site |

### Rollback

Remove the variable and redeploy. Verification remains in Search Console until
you remove the property; it does not affect the site.

---

## Action 5: verify Bing Webmaster Tools

### Why

Bing powers Bing search and Microsoft Copilot. Verification enables sitemap
submission and crawl diagnostics.

### Prerequisites

- A Microsoft account.
- About 10 minutes, or less if Google Search Console is already verified.

### Steps

1. Open <https://www.bing.com/webmasters>.
2. Choose **Add site** and enter
   `https://mimir-software-factory.github.io/`.
3. Preferred path: **Import from Google Search Console** after Action 4 is
   complete.
4. Manual path: choose **HTML meta tag** and copy only the `content` value from
   the `msvalidate.01` tag.
5. Add the repository variable:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | The `msvalidate.01` content value |

6. Re-run the deployment and click **Verify**.
7. Submit `https://mimir-software-factory.github.io/sitemap.xml` under
   **Sitemaps**.

### Verify

```bash
curl -s https://mimir-software-factory.github.io/ | grep -o 'msvalidate.01[^>]*'
```

### Acceptance criteria

- [ ] Property verified
- [ ] `NEXT_PUBLIC_BING_SITE_VERIFICATION` set
- [ ] Sitemap submitted
- [ ] No crawl errors after 48 hours

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Verification fails | Google token used in the Bing variable | Use the `msvalidate.01` value |
| No data after a week | Low traffic | Expected |
| Import fails | Google property not verified | Complete Action 4 first |

### Rollback

Remove the variable and redeploy.

---

## Optional actions

### Cal.com booking

1. Create a 20-minute event type in Cal.com.
2. Copy the public link, for example `https://cal.com/mimir-software-factory/intro`.
3. Set `NEXT_PUBLIC_CAL_LINK` and redeploy.
4. Confirm the card opens the booking page. Clicks are tracked as
   `booking_click`.

Without the variable, the card falls back to the contact form anchor.

### Branded email and custom domain

- **Email:** set `NEXT_PUBLIC_CONTACT_EMAIL` when a branded mailbox exists.
  Update the Formspree destination if the address changes.
- **Domain:** `mimirsoftwarefactory.com` was unregistered at the time of
  writing. Registering it requires a `CNAME` file in `public/`, a new
  `NEXT_PUBLIC_SITE_URL` and an updated canonical origin in the workflow.
  Treat this as a separate project, not part of this sprint.

---

## Sequencing plan

### Day 1 (30 minutes)

1. Switch the Pages source (Action 1).
2. Add the founder photo (Action 2).
3. Run `npm run verify:full` if you changed anything in the repository.

### Day 2 (50 minutes)

1. Create the PostHog project and enable cookieless tracking (Action 3).
2. Add both PostHog variables.
3. Verify live events and the absence of cookies.
4. Verify Google Search Console (Action 4) and submit the sitemap.

### Day 3 (10 minutes)

1. Verify Bing Webmaster Tools (Action 5) and submit the sitemap.
2. Optional: add the Cal.com link.

### Week 2 review

- Check Search Console coverage and Core Web Vitals.
- Check PostHog for the first funnel: visit → service page → CTA or booking.
- Confirm the founder photo and analytics survive a fresh deployment.
- Decide whether the custom domain is worth starting.

---

## Acceptance checklist

Copy this table into the release ticket and fill the evidence column.

| Action | Done | Evidence | Date |
|---|---|---|---|
| Pages source is GitHub Actions | [ ] | No Jekyll run on the next push | |
| Founder photo live | [ ] | Screenshot of `/about/` | |
| PostHog key set | [ ] | Variable exists | |
| PostHog cookieless enabled | [ ] | Project setting screenshot | |
| PostHog events received | [ ] | Live events screenshot | |
| No PostHog cookies | [ ] | DevTools screenshot | |
| Google property verified | [ ] | Search Console screenshot | |
| Google sitemap success | [ ] | Sitemap status screenshot | |
| Bing property verified | [ ] | Bing screenshot | |
| Bing sitemap submitted | [ ] | Sitemap status screenshot | |
| Optional Cal.com | [ ] | Booking page opens | |

---

## Verification runbook

Run these after the actions are complete and a deployment has finished.

```bash
# 1. The live homepage must be the Next.js export, not the README
curl -s https://mimir-software-factory.github.io/ | grep -o '<title>[^<]*</title>'

# 2. 57 canonical URLs in the sitemap
curl -s https://mimir-software-factory.github.io/sitemap.xml | grep -c '<loc>'

# 3. Verification meta tags
curl -s https://mimir-software-factory.github.io/ | grep -E 'google-site-verification|msvalidate.01'

# 4. AI crawler and sitemap policy
curl -s https://mimir-software-factory.github.io/robots.txt

# 5. The local full gate
npm run verify:full
```

Expected results:

- title contains `Mímir Software Factory: Data & AI engineering`;
- sitemap count is `57`;
- both verification tags appear once Google and Bing are configured;
- `robots.txt` contains `GPTBot`, `OAI-SearchBot`, `ClaudeBot`,
  `PerplexityBot` and the sitemap line;
- `verify:full` exits 0 with 118 unit, 53 artifact and 70 browser tests passing.

---

## Risks if skipped

| Skipped action | Risk |
|---|---|
| Pages source | Every push temporarily serves a README page, which can be indexed or seen by a visitor, and monitoring produces false alarms |
| Founder photo | The site looks less personal than the offer requires |
| PostHog | No data on which services, CTAs or resources attract interest; decisions stay anecdotal |
| Google Search Console | Indexing problems and query data are invisible |
| Bing Webmaster Tools | Bing and Copilot coverage is unmeasured |
| Cal.com | Booking requires an email round trip |

---

## Related documents

- [REQUIRED-SETUP.md](./REQUIRED-SETUP.md) — the full manual with troubleshooting
- [SHORT-TERM-IMPLEMENTATION-PLAN.md](./SHORT-TERM-IMPLEMENTATION-PLAN.md) — the active release plan
- [QUALITY-GATES.md](./QUALITY-GATES.md) — how to run and trust the gates
- [../SECURITY.md](../SECURITY.md) — secret handling and analytics privacy
- [../README.md](../README.md) — stack, deployment and environment reference
