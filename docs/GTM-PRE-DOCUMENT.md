# Mímir Software Factory — Website Assessment, Resource Plan, and Go-to-Market Automation Strategy

**Status:** Pre-document — draft for founder review. Not yet an approved plan.
**Date:** 1 December 2026
**Scope:** Current static website, resource library, marketing and sales strategy, and the agentic GTM system to support it
**Basis:** Repository and built export at commit `89e2e41` (`Ship the data-foundation product page in PT and ES`), plus desk research on 2026 GTM tooling and compliance
**Owner:** Founder

> This is a pre-document: it records the assessment, the proposed direction, and the decisions still open. It becomes the input to a short-term implementation plan once the decisions in section 7 are made. Nothing here is committed work yet.

---

## 0. Executive summary

The website is not a first draft. It is a technically strong, trilingual, well-tested marketing asset with better foundations than most boutique consultancies ever build. The gap is not craft. The gap is **proof, focus, distribution, and measurement**.

The single most important strategic decision is this: **for the next 6–12 months, sell services led by a productised entry offer, using data-foundation as the differentiator — not as the lead product.** The product lanes are still technical previews, there is no demo or screenshot walkthrough, and the market does not yet know the category. Services revenue should fund the product's proof.

### Ten recommendations

1. **Buy the domain and branded email now.** `github.io` plus a Gmail address is the largest avoidable trust gap for a firm selling to mid-market buyers. Keep the codebase; add a custom domain; move to Cloudflare Pages only if you need edge redirects, previews, or a CMS later.
2. **Activate measurement before doing marketing.** PostHog, Google Search Console, Bing Webmaster Tools, Cal.com, and a CRM. The site already emits events; they are currently discarded. See `docs/NEXT-ACTIONS.md`.
3. **Create three honest, anonymised engagement notes.** No fake logos, no invented metrics. Use "situation → intervention → evidence → what changed", with client names withheld under NDA. This is the biggest missing trust asset.
4. **Reduce the number of front doors.** There are four services, a seven-offer product page, and an audit. Consolidate the entry point into one **Readiness Sprint** (which absorbs the audit deliverables) and one primary CTA: **book a 20-minute fit call**. Use the free scorecard as the secondary CTA.
5. **Add an interactive AI & Data Readiness Scorecard.** It is simultaneously a lead magnet, a product demo, a sales qualification tool, and original benchmark data. Build it client-side; capture email only for the personalised report.
6. **Publish 12–15 new resources in three tiers** (broad lead magnets, practitioner credibility assets, commercial buyer guides). Six are enough for the next 90 days. Details in section 3.
7. **Run a founder-led, trigger-based outbound motion** of 20–30 accounts per week — not volume blasting. Email on a secondary domain, manual LinkedIn, human approval on every first touch. Do not buy an AI SDR yet.
8. **Build the GTM system on a small, owned stack:** Attio (CRM) + Instantly (sending) + n8n (orchestration) + Apollo/Clay (data) + Cal.com + Loops + PostHog. Target AUD/USD 150–300 per month at the start. Details in section 5.
9. **Own the Australia–Latin America corridor.** Trilingual delivery is a real differentiator that most Australian competitors cannot match. Build content and partnerships around Australian companies with LatAm operations and LatAm companies expanding to Australia.
10. **Do not replatform the website before going to market.** The current Next.js static export is fast and cheap. Add a domain, measurement, lead capture, and content workflow first. Replatform only when publishing friction is the bottleneck.

---

## 1. Current state assessment

### 1.1 What exists today

| Area | Evidence from the repository and build |
|---|---|
| Locales | English (`/`), Brazilian Portuguese (`/pt/`), Latin American Spanish (`/es/`) |
| Indexed URLs | 51 in `out/sitemap.xml` |
| Routes | Home, services hub, 4 service detail pages, product page, about, lab, insights hub, 3 articles, resources, contact, thank-you, privacy, terms, 404 |
| Structured data | `Organization`, `Person`, `WebSite`, `Service`, `SoftwareProduct`, `Article`, `BreadcrumbList` |
| SEO | Canonicals, hreflang alternates, per-locale and per-article OG images, sitemap, robots |
| AI crawler policy | Explicit allow rules for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Bytespider, meta-externalagent |
| Resources | 6 templates × 3 locales = 18 generated Excel workbooks, built from Markdown sources |
| Content depth | 3 long-form articles (7–9 min reads), 4 service pages, a substantial product page |
| Conversion | Contact form via Formspree, optional Cal.com booking, thank-you page, tracked CTAs |
| Analytics | PostHog integration present but inactive without a project key; cookieless, no person profiles |
| Quality | 118 unit, 53 artifact, 70 browser tests reported at release; Lighthouse budget; uptime config |
| Build weight | 51 URLs, ~35 MB export, 248 KB home HTML, ~680 KB JS chunks |
| Domain/email | `mimir-software-factory.github.io`, `mimirsoftwarefactory@gmail.com` |
| Proof | Reference architectures only; no client case studies, testimonials, logos, or outcome metrics |
| Lifecycle | No newsletter, RSS/JSON feed, lead magnet capture, CRM, or `llms.txt` |

### 1.2 What is genuinely strong

**Technical foundation.** Static export, three locales, hreflang, canonical URLs, structured data, OG images, a 404, a sitemap, and an AI-crawler-friendly robots file. This is better than most funded startups.

**Editorial discipline.** The copy avoids the usual consulting clichés: no "battle-tested", no "single source of truth", no invented accuracy figures, no fake client logos. The no-pricing policy is consistently enforced. That restraint is a trust signal.

**Offer clarity at the service level.** The four services have a clear problem → deliverables → process → outcomes → FAQ structure. The product page has lanes, operating model, architecture, offers, and a "what it is not" section — unusually honest.

**Resource quality.** The Excel workbooks are branded, localised, and genuinely useful. They are better than a generic PDF checklist.

**Operational maturity.** Quality gates, accessibility tests, security scanning, uptime monitoring, and a privacy-first analytics posture. This is the work of someone who ships.

### 1.3 Assessment scorecard

Scores are 1–5, where 5 is "market-leading for a founder-led boutique".

| Dimension | Score | Comment |
|---|---:|---|
| Technical foundation | 5 | Nothing important is missing; the gaps are operational, not architectural |
| Brand and visual craft | 4 | Coherent, distinctive, not generic; domain and email drag it down |
| Positioning clarity | 3 | Strong POV, but multiple audiences and offers dilute the first impression |
| Content depth | 3 | Three good articles is a start, not a content engine |
| Proof and credibility | 2 | Reference architectures are not the same as delivered outcomes |
| Conversion and lead capture | 2 | One contact form and an optional calendar link; no lifecycle |
| Measurement and GTM ops | 1.5 | Analytics inactive, no CRM, no funnel, no weekly review |
| Distribution | 1 | No audience engine, no newsletter, no partnerships, no outbound |
| Product storytelling | 3 | Ambitious and detailed, but no demo, screenshots, or trial path |
| **Overall** | **2.6** | **A strong asset that is pre-GTM, not market-ready** |

### 1.4 Gaps, prioritised

#### P0 — blocks credibility or measurement

1. **No owned domain or branded email.** Mid-market buyers notice. It also hurts email deliverability, which matters the moment outbound starts.
2. **No active analytics or search verification.** You cannot improve a funnel you cannot see.
3. **No CRM or lead lifecycle.** Formspree sends an email; nothing records source, stage, follow-up, or outcome.
4. **No proof of delivered work.** The site explicitly says reference designs are not case studies. That is honest, but it leaves the buyer with no evidence that you have changed a real business.
5. **No clear single next step.** "Start a conversation", "Discuss an audit", "Start with a readiness sprint", "Explore the audit", and "Talk to the founder" compete. A buyer should not have to choose a door.

#### P1 — limits pipeline

6. **No lead magnet capture or newsletter.** The free resources are ungated and untracked beyond a download event. There is no way to stay in touch with a warm visitor.
7. **Too few bottom-funnel pages.** No comparison pages, industry pages, location pages, glossary, engagement guide, security page, or "how to choose" content. The site answers "what do you do?" but not "why you, why now, why not the alternative?"
8. **No product demo.** The data-foundation page describes a platform a buyer cannot see. Even a 90-second screen recording and five screenshots would change the conversation.
9. **No case studies or client outcomes.** Three anonymised engagement notes would do more than ten more technical articles.
10. **Content workflow will throttle publishing.** Articles live inside three 1,881-line TypeScript dictionaries, plus `routes.ts` and `articleRouteKeys`. Adding one article requires edits in at least five places. A content engine needs one source file per article.

#### P2 — scale and differentiation

11. **No original research or benchmark.** A annual "State of AI & Data Readiness" report for Australian mid-market would create PR, sales conversations, and citation-worthy content.
12. **No partner or referral motion.** The fastest path to qualified pipeline for a boutique is other people's clients.
13. **No LatAm corridor narrative.** Trilingual capability is mentioned, but not turned into a market position.
14. **No security/trust centre.** Mid-market and enterprise buyers will ask about data handling, residency, subprocessors, and AI policy. Answer it before they ask.
15. **No lifecycle email.** No welcome sequence, nurture, reactivation, or post-engagement referral ask.

---

## 2. Website roadmap to market-ready

### 2.1 Guiding principles

- **Proof before polish.** One case study beats one more gradient.
- **One primary action per page.** Every page should end with the same two choices: book a fit call, or take the readiness check.
- **Services-led, product-differentiated.** Sell a paid diagnostic; use data-foundation as the reason the diagnostic leads somewhere credible.
- **Publish less, repurpose more.** Two strong articles a month, each turned into 8–10 LinkedIn posts, one newsletter, and one sales asset.
- **Keep the stack boring.** The website is not the product. Do not rebuild it while the pipeline is empty.

### 2.2 Phased plan

| Phase | Timing | Outcome | Main work |
|---|---|---|---|
| **0. Instrument** | Weeks 1–2 | You can see what happens | Domain, branded email, PostHog, Search Console, Bing, Cal.com, CRM, newsletter, UTM convention, weekly dashboard |
| **1. Convert** | Weeks 2–4 | Visitors become known contacts | Readiness Scorecard, gated report, newsletter capture, thank-you sequences, CRM webhook, booking flow |
| **2. Prove** | Weeks 3–6 | Buyers have evidence | 3 anonymised engagement notes, sample audit deliverable, 5 product screenshots + 90-second demo, security/trust page, engagement guide |
| **3. Compound** | Weeks 5–12 | Inbound and outbound feed each other | 6 new articles, 2 comparison pages, 2 industry pages, 1 benchmark report, 15 resources, LinkedIn cadence, partner kit |
| **4. Scale** | Months 4–6 | Repeatable pipeline | Double down on the best channel, formalise referrals, publish benchmark v1, consider paid retargeting only if organic works |

### 2.3 Pages and assets to add

Priority: **P0** = before outbound; **P1** = next 60 days; **P2** = next 6 months.

| # | Page/asset | Audience | Purpose | Priority | Effort |
|---|---|---|---|---|---|
| 1 | **AI & Data Readiness Scorecard** (interactive, client-side) | All | Lead magnet, qualification, product demo | P0 | 3–5 days |
| 2 | **Engagement notes** (3 anonymised case studies) | Buyers | Proof without breaking NDA | P0 | 2–3 days |
| 3 | **Engagement guide** ("How we scope, price, and deliver") | Buyers | Replaces public pricing with clarity | P0 | 2 days |
| 4 | **Security & trust page** | CIO/security | Data handling, residency, subprocessors, AI policy | P0 | 1–2 days |
| 5 | **Product demo page** (screenshots + 90-sec video) | Product buyers | Make data-foundation tangible | P1 | 2–3 days |
| 6 | **Sample audit deliverable** (redacted PDF) | Audit buyers | Show the artefact, not the promise | P1 | 1 day |
| 7 | **Comparison pages** ("Build vs buy", "data-foundation vs Databricks", "Audit vs Proof Lab") | In-market buyers | Capture high-intent search and AI answers | P1 | 3–4 days |
| 8 | **Industry pages**: finance, retail/e-commerce, industrial/logistics | Segment buyers | Relevance and SEO | P1 | 3 days |
| 9 | **Location pages**: Sydney/Australia, Brazil/LatAm | Local buyers | Local intent and credibility | P1 | 2 days |
| 10 | **Glossary / "AI production dictionary"** | Researchers, AI search | AEO citations and internal linking | P1 | 2 days |
| 11 | **Author page for the founder** | All | E-E-A-T, speaking, bylines | P1 | 1 day |
| 12 | **`llms.txt` and `llms-full.txt`** | AI crawlers | Clean entity and content map | P1 | 1 day |
| 13 | **RSS + JSON feed** | Aggregators, AI crawlers | Distribution and discovery | P1 | 0.5 day |
| 14 | **Newsletter archive** | Subscribers | Social proof and SEO | P2 | 1 day |
| 15 | **Benchmark report** ("State of AI & Data Readiness 2027") | Market, press | Original research, PR, lead magnet | P2 | 2–3 weeks |
| 16 | **Partner kit** (one-pager, co-delivery model, referral terms) | Partners | Referral channel | P2 | 2 days |
| 17 | **Public roadmap/changelog for data-foundation** | Product buyers | Momentum and transparency | P2 | ongoing |

### 2.4 Conversion architecture

Current: many CTAs, one form, optional booking.

Recommended:

```
Content / SEO / LinkedIn / Outbound
        │
        ▼
Landing page or article
        │
        ├── Primary CTA: Book a 20-minute fit call (Cal.com)
        │        └── Confirmation + pre-call questionnaire + calendar + email sequence
        │
        └── Secondary CTA: Take the 5-minute Readiness Scorecard
                 └── Result + benchmark + "get the full report" (email)
                          └── CRM record + segmented nurture
                                   └── Offer: Readiness Sprint
```

Specific changes:

- **Header CTA:** "Book a fit call" (not "Start a conversation").
- **Home hero:** one primary CTA and one secondary CTA. Remove or demote the rest.
- **Every service page:** add a "Not sure this is the right starting point? Take the scorecard" block.
- **Resources:** keep the templates ungated, but add an optional "Send me new templates" email capture. Gate only the scorecard report and benchmark.
- **Thank-you page:** add the next step (book a call, read one case study, subscribe).
- **Contact form:** add "What prompted you to reach out now?" and "Which outcome matters most?" — better qualification and better sales prep.
- **Booking:** make Cal.com the default, not optional. A 20-minute call is a lower-friction commitment than writing a message.
- **Exit path:** no pop-ups. A single inline newsletter block at the end of articles is enough.

### 2.5 Content operations: move articles to MDX

The current dictionary model is excellent for typed UI copy and terrible for publishing velocity.

Recommended structure:

```
content/
  articles/
    why-ai-pilots-stall/
      en.mdx
      pt.mdx
      es.mdx
      meta.json        # date, category, author, OG image, related
  resources/
    ai-readiness-scorecard/
      en.md
      pt.md
      es.md
  glossary/
    ...
```

- Keep `lib/i18n/dictionaries/*` for navigation, buttons, page furniture, and SEO templates.
- Generate article routes and sitemap entries from the content directory.
- Add frontmatter validation (Zod) so a missing locale or description fails the build.
- Add MDX components for callouts, figures, tables, and code.
- Add draft/publish and scheduled publishing.
- Compute reading time at build time.
- Add "related articles" by tag, not by hard-coded route keys.

This turns a 5-file edit into a 1–3-file edit and makes a two-articles-per-month cadence realistic.

### 2.6 Domain and hosting migration

**Recommendation:** buy the domain, keep the codebase, stay on GitHub Pages with a custom domain for now. Move to Cloudflare Pages when you need edge redirects, preview deployments, or a CMS.

| Option | Fit | Cost | Notes |
|---|---|---|---|
| **GitHub Pages + custom domain** | Current static export | Free | Simplest; add `public/CNAME`, set `NEXT_PUBLIC_SITE_URL`, GitHub redirects the `github.io` URL to the custom domain |
| **Cloudflare Pages** | Static export + edge | Free/Pro | Better DNS, redirects, cache, WAF, analytics, previews; good next step |
| **Vercel** | If you add server features | Free/Pro | Excellent DX; not needed for a static site |
| **Webflow/Framer** | Non-technical editing | AUD 30–60/mo | Would throw away the current engineering asset; not recommended |
| **Sanity/Contentful + current frontend** | Non-technical editing later | Free/paid | Add only when a second editor joins |

**Domain shortlist to check (availability and trademark):**

- `mimirsoftwarefactory.com` — exact brand, long but unambiguous.
- `mimirfactory.com` — shorter, easier to say.
- `mimir.software` — modern, but `.software` is less familiar to mid-market buyers.
- `mimir.com.au` — strong for the Australian market if available.
- `mimir.io` / `mimir.dev` — likely taken and too generic.

Buy the `.com` and `.com.au` if both are available. Avoid a name that conflicts with existing Mímir-branded companies; check IP Australia and, if selling in Brazil, INPI.

**Migration checklist:**

- [ ] Register domain and set DNS (Cloudflare recommended).
- [ ] Create branded mailboxes: `leandro@`, `hello@`, `security@`.
- [ ] Add `public/CNAME`.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the new origin.
- [ ] Update `NEXT_PUBLIC_CONTACT_EMAIL`, Formspree destination, and Cal.com link.
- [ ] Update schema `@id`s, OG image URLs, sitemap, robots `Host`, and uptime checks.
- [ ] Add the new property to Google Search Console and Bing; keep the old property for monitoring.
- [ ] Submit the new sitemap; request indexing for the three locale homes.
- [ ] Verify the old `github.io` URL redirects to the new domain.
- [ ] Update LinkedIn, GitHub, email signatures, proposals, and invoices.
- [ ] Add SPF, DKIM, DMARC for the root domain and a separate outbound subdomain (section 5.8).

### 2.7 Technical SEO and AEO checklist

Already done well: canonicals, hreflang, sitemap, schema, OG images, robots, AI crawler allowlist.

Add:

- [ ] `llms.txt` with a one-paragraph entity description, key pages, services, product, resources, and contact.
- [ ] `llms-full.txt` with clean Markdown of the most important pages (home, services, product, about, 3 articles).
- [ ] RSS and JSON feeds for insights.
- [ ] `Article` schema with `author` as a real `Person` URL, `dateModified`, and `image`.
- [ ] `FAQPage` schema on pages with genuine Q&A (optional; Google rich results are limited, but AI engines parse it).
- [ ] `BreadcrumbList` on every nested page (already partly present).
- [ ] Author page with `sameAs`, credentials, and a list of articles.
- [ ] Internal linking: every article links to one service, one resource, and one case study.
- [ ] Canonical `Organization` and `Person` entities referenced by `@id` everywhere.
- [ ] `og:locale` and `og:locale:alternate` tags.
- [ ] Image `alt` text that describes the diagram, not "diagram".
- [ ] 301/308 redirect map for any renamed URLs.
- [ ] A "last updated" date on articles and resources.
- [ ] A single H1 per page and a logical heading hierarchy.
- [ ] A 404 page that offers the three most useful routes and a search-free navigation.

**AEO/GEO note:** AI answers are increasingly assembled from entity data, third-party mentions, and clearly structured pages. The site's schema is a good start. The bigger levers are: consistent naming, original definitions, comparison pages, being cited on Reddit/LinkedIn/industry sites, and a clean `llms.txt`. Do not over-invest in "AI SEO" tactics before the basics of proof and distribution are in place.

---

## 3. Resource library proposal

### 3.1 Role of each tier

| Tier | Purpose | Gate? | Example |
|---|---|---|---|
| **Tier 1 — Broad lead magnets** | Attract mid-market buyers, generate emails, qualify | Optional email for the report | Readiness Scorecard, 90-day plan |
| **Tier 2 — Practitioner assets** | Build credibility with data teams, earn links and AI citations | Ungated | Agent readiness checklist, dbt review |
| **Tier 3 — Commercial buyer guides** | Help buyers choose, shorten sales cycles | Optional email | RFP matrix, vendor questions |
| **Tier 4 — Original research** | PR, speaking, benchmark, annual anchor | Gated report + public summary | State of AI & Data Readiness |

### 3.2 Fifteen resources to add

| # | Resource | Format | Audience | Funnel role | Effort |
|---|---|---|---|---|---|
| 1 | **AI & Data Readiness Scorecard** | Interactive web app + PDF/XLSX | COO, CIO, Head of Data | Lead magnet + qualification + product demo | 3–5 days |
| 2 | **90-Day Data Foundation Plan** | XLSX + Notion/Markdown | Head of Data, CTO | Planning lead magnet | 1–2 days |
| 3 | **AI Use Case Business Case** | XLSX + one-page PDF | Product, finance, operations | Helps champion sell internally | 1–2 days |
| 4 | **Data Platform Cost & FinOps Model** | XLSX with scenarios | CFO, Head of Data | High-value, differentiates on cost discipline | 2–3 days |
| 5 | **AI Agent Production Readiness Checklist** | XLSX + PDF | Engineering, risk, ops | Category-defining practitioner asset | 2 days |
| 6 | **Agentic BI Golden Questions Workbook** | XLSX | Analytics, BI leads | Ties directly to data-foundation | 1–2 days |
| 7 | **MLOps / LLMOps Maturity Model** | XLSX + radar chart | Engineering leaders | Diagnostic and upsell | 2 days |
| 8 | **Data Governance & Access Review Pack** | XLSX + policy templates | Security, compliance | Enterprise readiness | 2–3 days |
| 9 | **Data Contract + SLA Pack** (extend existing) | XLSX + worked example | Data engineers | Credibility, SEO | 1 day |
| 10 | **dbt / Analytics Engineering Review Checklist** | XLSX + PDF | Analytics engineers | Practitioner credibility | 1 day |
| 11 | **Data Platform RFP & Vendor Evaluation Matrix** | XLSX | CIO, procurement | Bottom-funnel buyer guide | 2 days |
| 12 | **"What to Ask Before You Buy an AI Pilot"** | PDF + web page | Economic buyer | Bottom-funnel, sales enablement | 1–2 days |
| 13 | **Security, Residency & Subprocessor Questionnaire** | PDF + web page | Security, procurement | Removes a major objection | 1–2 days |
| 14 | **Engagement Scoping Template** | XLSX/PDF | Buyers and partners | Standardises proposals | 1 day |
| 15 | **State of AI & Data Readiness (annual)** | Report + webinar + dataset | Market, press | PR, authority, annual anchor | 2–3 weeks |

### 3.3 Build order for the next 90 days

1. **Readiness Scorecard** — because it does the most jobs at once.
2. **AI Agent Production Readiness Checklist** — because agentic AI is the differentiator and the market is full of vague advice.
3. **Data Platform Cost & FinOps Model** — because cost is a real buying objection and most competitors ignore it.
4. **AI Use Case Business Case** — because champions need help persuading a CFO.
5. **RFP & Vendor Evaluation Matrix** — because it captures buyers who are already in market.
6. **State of AI & Data Readiness (v0.5)** — start with 20–30 interviews, publish a 10-page summary, expand annually.

### 3.4 Format standards

- Every resource has a one-page web version, a downloadable file, and a short "how to use this" section.
- Every workbook has a cover, a "who this is for", a "how to use", a worked example, and a Mímir contact sheet (already the pattern).
- Every resource has a stable URL, an OG image, and a `DigitalDocument`/`HowTo`/`Article` schema where appropriate.
- Every resource has an owner and a review date.
- No resource claims client results unless they are anonymised and permissioned.
- Track: page views, downloads, email captures, and downstream meetings per resource.

---

## 4. Marketing and sales strategy

### 4.1 Market and ICP

**Primary market for the next 6 months:** Australia (Sydney, Melbourne, Brisbane), mid-market companies with 50–500 employees and AUD 20M–500M revenue, in:

- Financial services, insurance, and fintech
- Retail, e-commerce, and consumer goods
- Industrial, logistics, and supply chain
- Professional services and technology companies with data-heavy operations

**Secondary market:** Brazil and Spanish-speaking Latin America, prioritising:

- Brazilian mid-market companies modernising data platforms
- LatAm software companies serving Australian or US clients
- Australian companies with operations or shared services in Brazil/LatAm

**Buyer committee:**

| Role | Cares about | What they need |
|---|---|---|
| Economic buyer (COO, CFO, CIO) | Cost, risk, time to value, accountability | Business case, fixed scope, references |
| Champion (Head of Data, Head of Engineering) | Architecture, quality, team leverage | Reference architecture, sample deliverables, peer credibility |
| Blocker (Security, IT, procurement) | Data handling, residency, access, vendor risk | Security page, questionnaire, contract terms |
| Influencer (analytics lead, product lead) | Usability, dashboards, AI quality | Demo, evaluation approach, training |

**Anti-ICP (say no early):**

- Companies looking for staff augmentation at the lowest hourly rate.
- Pre-revenue startups with no data or budget.
- Enterprises requiring a 12-month procurement cycle before any paid diagnostic.
- Buyers who want a "quick AI demo" with no owner or success metric.

### 4.2 Positioning

**Category:** data and AI engineering partner for mid-market companies.

**Positioning statement:**

> For mid-market companies in Australia and Latin America that have data spread across systems and AI ambitions that keep stalling, Mímir Software Factory is the founder-led engineering partner that builds one governed data foundation and takes AI into production — in your own cloud, with fixed scope, known costs, and a handover your team can own. Unlike agencies that leave a demo or platforms that require a new department, we deliver the foundation and the operating model together.

**Messaging pillars:**

1. **Production, not demos.** "AI that makes it to production."
2. **Foundation before models.** "Most AI projects stall at the data foundation."
3. **Cost known before change.** "A cost estimate before commit and before apply."
4. **Your accounts, your code, your state.** "No lock-in by design."
5. **One agent, not ten pilots.** "Autonomy is earned, not assumed."
6. **Trilingual, two markets.** "Sydney and Latin America, in English, Portuguese, and Spanish."

**Enemy:** demo-driven AI, big-bang platform programmes, and agencies that hand over a system nobody can operate.

**Proof strategy until case studies exist:**

- Publish the framework and the artefacts.
- Show the reference architecture and the evaluation harness.
- Give away genuinely useful templates.
- Offer a paid, low-risk diagnostic.
- Use "reference conversations available on request" only if you can deliver them.

### 4.3 Offer ladder

The current site has four services, seven product offers, and an audit. Too many entry points. Consolidate:

| Stage | Offer | Duration | Purpose | Price posture |
|---|---|---|---|---|
| **Attract** | Readiness Scorecard | 5 minutes | Qualify and capture | Free |
| **Entry** | **Readiness Sprint** (absorbs the AI & Data Audit) | 2 weeks | Paid diagnostic, roadmap, starter scope | Fixed fee, quoted |
| **Prove** | AI Proof Lab | 3–4 weeks | Test one use case against signed criteria | Fixed fee, quoted |
| **Build** | Data Platform Starter | 6–10 weeks | Governed foundation, one domain, dashboards | Fixed fee, quoted |
| **Expand** | Source / domain / metrics units | 1–3 weeks each | Land-and-expand | Fixed unit price |
| **Run** | Run subscription | Monthly | Monitoring, FinOps, incidents, health report | Monthly retainer |

**Recommendation:** make the **Readiness Sprint** the single front door. It is easier to buy than "an audit" or "a product", it produces a roadmap, and it naturally leads to the Starter or Proof Lab. Rename the audit page to "Readiness Sprint" or make the audit a sub-deliverable. Keep the AI & Data Audit as an SEO page if it has search value, but point both to the same offer.

**Pricing policy:** keep no public prices, but publish an **engagement guide** that explains:

- The units of work (diagnostic, source, domain, metrics pack, run).
- What drives cost (number of sources, domains, environments, security requirements, timeline).
- What is included and what is not.
- How the proposal is built and how long it takes.
- Typical timelines, not prices.

This preserves the "quoted individually" policy while removing the buyer's biggest uncertainty.

### 4.4 Channels and motion

Ranked by expected return for a solo founder in the next 6 months:

| Rank | Channel | Motion | Weekly cadence | Why |
|---:|---|---|---|---|
| 1 | **Founder LinkedIn** | Organic content + manual DMs to warm contacts | 3–5 posts, 20 comments, 10 DMs | Highest trust, lowest cost, direct access to buyers |
| 2 | **Trigger-based outbound** | 20–30 target accounts, 3 contacts each, 2-step email + manual LinkedIn | 20–30 accounts/week | Predictable pipeline while SEO compounds |
| 3 | **SEO/AEO content** | 2 articles/month, 1 comparison page, 1 glossary entry | 1 publish/week | Compounding; supports outbound and AI answers |
| 4 | **Referrals and partners** | AWS/Databricks partners, ERP/BI implementers, fractional CFO/CTO networks | 5 conversations/week | Warm, pre-qualified, higher close rate |
| 5 | **Newsletter** | "Production Notes", weekly | 1 send/week | Owns the audience; reuses content |
| 6 | **Events/webinars** | Quarterly "AI Production Clinic" or meetup talk | 1/quarter | Authority and recorded content |
| 7 | **Paid ads** | LinkedIn retargeting only after organic works | Not yet | Premature; expensive for a niche |
| 8 | **Cold LinkedIn automation** | Not recommended initially | — | ToS risk; brand risk; low trust for a founder-led firm |

**Outbound principle:** trigger-based, not volume-based. Target accounts showing:

- A new Head of Data, CDO, CTO, or CIO.
- Hiring for data engineers, analytics engineers, or ML engineers.
- A funding round, acquisition, or new market entry.
- A migration to Databricks, Snowflake, BigQuery, or Fabric.
- A public AI initiative or pilot announcement.
- A regulatory or reporting change (APRA, ASIC, LGPD, etc.).

**Sequence shape (email, 3 touches over 12 days):**

1. **Touch 1 — observation + relevance.** One specific observation about their data/AI situation, one sentence on what you do, one low-friction ask (not "book a demo").
2. **Touch 2 — useful asset.** Send the most relevant resource (scorecard, cost model, agent checklist) with a one-line reason.
3. **Touch 3 — close the loop.** "If this is not a priority, tell me and I will stop." Easy opt-out.

Then move to quarterly nurture. Do not run 8-touch sequences on a cold list.

### 4.5 Content engine

**Pillars:**

1. **Production AI** — why pilots stall, evaluation, ownership, operating models.
2. **Data foundation economics** — cost, build vs buy, platform readiness, FinOps.
3. **Agentic AI governance** — permissions, guardrails, escalation, evaluation, audit.
4. **Australia–Latin America corridor** — cross-border delivery, language, residency, remote teams.
5. **Build-in-public data-foundation** — architecture decisions, product notes, lessons.

**Formats:**

- Long-form article (1,200–2,000 words) twice a month.
- One comparison or buyer-guide page per month.
- One glossary entry per week (short, definitional, internally linked).
- LinkedIn: 3–5 posts per week, repurposed from articles and client conversations.
- Newsletter: weekly, 3–5 short items, one CTA.
- Video: 90-second explainers and product walkthroughs, repurposed from articles.

**Editorial calendar (first 90 days):**

| Week | Article | Asset | LinkedIn theme |
|---|---|---|---|
| 1 | "The real cost of a stalled AI pilot" | Cost model | Cost of delay |
| 2 | "What a production-ready AI agent needs" | Agent checklist | Guardrails |
| 3 | "Build vs buy a data platform in 2027" | Comparison page | Decision framing |
| 4 | "The mid-market data platform stack that survives year one" | Reference architecture | Architecture |
| 5 | "How to run an AI proof lab without wasting a quarter" | Proof Lab one-pager | Evaluation |
| 6 | "The Australia–Brazil data corridor" | LatAm page | Cross-border |
| 7 | "What to ask before you buy an AI pilot" | Buyer guide | Procurement |
| 8 | "From spreadsheets to governed metrics" | Sample audit | Foundation |
| 9–12 | Benchmark interviews and report drafting | Benchmark v0.5 | Research teasers |

### 4.6 Partnerships and referrals

**Target partner types:**

- AWS and Databricks implementation partners without a data engineering practice.
- ERP implementers (NetSuite, Dynamics, SAP Business One) whose clients need reporting and AI.
- BI consultancies (Power BI, Tableau, Looker) that do not build pipelines.
- Fractional CFO/CTO networks and boutique management consultancies.
- Recruitment firms placing data leaders (referral reverse: they place, you deliver).
- Australia–LatAm business councils, chambers, and diaspora networks.

**Partner offer:**

- Co-delivery: you lead the data/AI work, they lead the domain or implementation.
- White-label diagnostic: they sell the Readiness Sprint, you deliver it.
- Referral fee: 10% of the first engagement or a fixed finder's fee, documented.
- Joint content: co-authored article, webinar, or benchmark interview.

**Partner kit:** one-pager, ICP, offer summary, co-delivery model, referral terms, and a 15-minute intro deck.

### 4.7 Latin America approach

- **Brazil first.** Portuguese content, LGPD-aware messaging, and a local partner. São Paulo time zone overlaps with Sydney in the morning.
- **Then Mexico, Colombia, Chile.** Neutral Spanish, local payment methods, and a partner in each market.
- **Position the corridor, not just the language.** "Australian engineering discipline, Latin American delivery economics and language." This is credible and hard to copy.
- **WhatsApp only with opt-in.** Use the WhatsApp Business App for inbound conversations at first. Move to the Business API (via a BSP) only when volume justifies it and you can evidence opt-in.
- **Localise proof.** A Brazilian case study will outperform an Australian one in Brazil, even if the technical work is similar.
- **Currency and contracts.** Quote in USD or AUD; use Wise or a local entity when the volume justifies it. Get local legal review for LGPD and contract enforceability.

### 4.8 Sales process

| Stage | Exit criteria | Owner | Artefact |
|---|---|---|---|
| 0. Target | Account fits ICP and has a trigger | Founder | CRM record |
| 1. Connected | Reply or intro call booked | Founder | Calendar |
| 2. Discovery | Pain, impact, data, sponsor, timeline, budget range understood | Founder | Discovery notes |
| 3. Fit | Scored against urgency, data access, sponsor, budget, timeline, technical fit | Founder | Fit score |
| 4. Diagnostic proposal | Scope, deliverables, fee, start date sent | Founder | Proposal |
| 5. Diagnostic delivered | Roadmap and Starter scope accepted | Founder | Readiness report |
| 6. Build proposal | Scope, success criteria, fee, timeline sent | Founder | SOW |
| 7. Security/legal | Questionnaire, DPA, insurance, access agreed | Founder + client | Signed docs |
| 8. Won | Deposit or PO received; kickoff booked | Founder | Onboarding pack |
| 9. Lost | Reason recorded; nurture sequence set | Founder | Loss note |

**Fit scoring (1–5 each, 24+ = pursue):**

- Urgency of the problem.
- Executive sponsor with budget.
- Access to data and stakeholders.
- Realistic timeline (can start within 60 days).
- Technical fit with your lanes and skills.
- Ability to pay and willingness to use fixed scope.

**Discovery questions:**

1. What changed in the business that made this a priority now?
2. What happens if nothing changes in the next 12 months?
3. Which decision or report is currently slow, manual, or distrusted?
4. Where does the data live, and who owns each source?
5. What have you already tried, and why did it stop?
6. Who needs to agree for this to happen, and what do they care about?
7. What does success look like in 90 days, in business terms?
8. What is the budget range you have in mind, and how is it funded?
9. What are the security, residency, or procurement constraints?
10. What would make you say no?

**Proposal structure:**

1. Situation and evidence (what you heard, not what you assume).
2. Recommended outcome and success criteria.
3. Scope, deliverables, and exclusions.
4. Approach and timeline.
5. Team and governance.
6. Assumptions and dependencies.
7. Fee and payment terms.
8. Why Mímir, and what happens next.

**Follow-up:** 3 touches over 10 days, then a quarterly check-in. Never more than 3 unanswered follow-ups.

### 4.9 Sales assets to create

- One-page service summaries (audit, platforms, AI/ML, agentic AI).
- Three anonymised engagement notes.
- Sample Readiness Sprint report (redacted).
- Security and data handling pack.
- Reference architecture pack.
- ROI/cost model calculator.
- Proposal and SOW templates.
- MSA template (lawyer-reviewed).
- Partner one-pager.
- Objection handling guide (price, size, risk, incumbents, AI hype).

### 4.10 90-day execution plan

| Weeks | Focus | Deliverables |
|---|---|---|
| **1–2** | Instrument | Domain, email, PostHog, Search Console, Bing, Cal.com, Attio, newsletter, UTM convention, dashboard |
| **3–4** | Convert | Scorecard live, email capture, thank-you sequences, CRM webhook, engagement guide, security page |
| **5–6** | Prove | 3 engagement notes, sample audit, product screenshots + demo video, 2 articles |
| **7–8** | Launch outbound | 50-account list, 2 sequences, 20 accounts/week, manual LinkedIn, 3 posts/week, first webinar |
| **9–10** | Compound | 2 comparison pages, 2 industry pages, 1 benchmark interview batch, newsletter weekly |
| **11–12** | Review | Pipeline review, channel ROI, win/loss, double down, publish benchmark v0.5, referral kit |

**Weekly cadence (founder time):**

| Day | Activity | Time |
|---|---|---|
| Monday | Pipeline review, CRM hygiene, week plan | 45 min |
| Tuesday | Content production (article/LinkedIn) | 3 h |
| Wednesday | Outbound research + drafts + approval | 2 h |
| Thursday | Sales calls + follow-ups | 3 h |
| Friday | Publish, newsletter, partner outreach, review metrics | 2 h |

This is deliberately under 12 hours a week of GTM, because delivery is the constraint.

### 4.11 KPIs and targets

These are realistic for a solo founder starting from near-zero distribution. Adjust after 90 days.

| Metric | Month 3 | Month 6 | Month 12 |
|---|---:|---:|---:|
| Qualified conversations/month | 6–10 | 12–20 | 20–30 |
| Paid engagements (cumulative) | 1–2 | 3–5 | 8–12 |
| Pipeline value (3× revenue target) | 3× | 3× | 3× |
| Outbound accounts contacted/week | 20 | 30 | 40 |
| Positive reply rate | 4–8% | 6–10% | 8–12% |
| Content published/month | 2 articles + 12 posts | 2 + 16 | 3 + 20 |
| Newsletter subscribers | 50–100 | 200–400 | 600–1,000 |
| Monthly site visitors | 300–600 | 1,000–2,000 | 3,000–5,000 |
| Resource downloads/month | 30–60 | 100–200 | 300–500 |
| Scorecard completions/month | 20–40 | 60–120 | 150–300 |
| Proposal win rate | 25–35% | 30–40% | 35–45% |
| Average engagement value | — | — | Track and grow |

**Leading indicators to review weekly:** posts published, accounts researched, messages approved, replies, calls booked, proposals sent, follow-ups completed.
**Lagging indicators to review monthly:** pipeline, win rate, cycle time, average value, source of won deals, loss reasons.

### 4.12 Budget

Indicative USD, excluding domain and legal. Verify current pricing before purchase.

| Item | Lean (month 1–3) | Growth (month 4–6) |
|---|---:|---:|
| Domain | ~1/mo amortised | ~1/mo |
| Google Workspace | 7–14 | 14–28 |
| CRM (Attio) | 0 (free) | 29 |
| Sending (Instantly) | 37 | 97 |
| Data/enrichment (Apollo/Clay) | 0–49 | 149 |
| Automation (n8n self-hosted/cloud) | 0–25 | 25 |
| Scheduling (Cal.com) | 0 | 0–12 |
| Newsletter (Loops/Buttondown) | 0–29 | 29–49 |
| Analytics (PostHog) | 0 | 0 |
| Forms (Formspree) | 0–10 | 10 |
| Content/design tools | 0–30 | 50 |
| **Total** | **~50–200** | **~400–550** |

**Deliberately not in the budget yet:** AI SDR platforms (USD 900–2,000+/month), LinkedIn automation (USD 99+/seat), enterprise SEO tools (USD 139+/month), paid ads. Add them only when a manual playbook is proven.

---

## 5. Marketing and sales automation solution

### 5.1 Build vs buy

| Layer | Buy | Build | Recommendation |
|---|---|---|---|
| CRM | Attio, HubSpot, Pipedrive | — | **Buy Attio**; it is free for a solo founder and flexible enough to model services, partners, and product |
| Sending | Instantly, Smartlead | — | **Buy Instantly** for simplicity; move to Smartlead if you need API depth |
| Data/enrichment | Apollo, Clay | — | **Start with Apollo free**; add Clay when you need signals and waterfalls |
| Orchestration | n8n, Make, Zapier | Custom Node/Python | **Buy n8n**; you are technical and it keeps prompts and data in your control |
| AI agents | OpenAI/Anthropic API | Local prompts + evals | **Build thin agents** on top of APIs; do not buy an AI SDR yet |
| Content repurposing | Buffer/Typefully | n8n + LLM | **Build** the repurposing workflow; buy scheduling if needed |
| Analytics | PostHog | — | **Buy/use PostHog free**; already integrated |
| Scheduling | Cal.com | — | **Use Cal.com**; already supported |
| Newsletter | Loops, Buttondown, Kit | — | **Use Loops** for product-like sequences; Buttondown for simplicity |
| Proposals | PandaDoc, Better Proposals | Google Docs + e-sign | **Start with Docs + e-sign**; buy PandaDoc when volume justifies |
| WhatsApp | Meta BSP (360dialog, Twilio) | — | **Wait**; use the Business App manually until opt-in volume justifies the API |

**Core principle:** buy the commodity layers (sending, CRM, scheduling), build the differentiated layer (research, drafting, triage, content repurposing) because that is where your engineering advantage and brand voice live.

### 5.2 Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SIGNAL SOURCES                              │
│  LinkedIn • job boards • funding news • tech stack changes •        │
│  website visits • content downloads • scorecard completions •       │
│  inbound replies • partner introductions • events                   │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      DATA + ENRICHMENT LAYER                        │
│  Apollo / Clay: company, contacts, tech stack, headcount, triggers  │
│  Website: PostHog events, scorecard results, resource downloads     │
│  CRM: Attio records, stages, notes, consent, suppression            │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        INTELLIGENCE LAYER                           │
│  Fit score • trigger score • account brief • persona • angle •      │
│  relevant proof asset • suggested opening line • language           │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    DRAFTING + APPROVAL LAYER                        │
│  Scribe agent drafts EN/PT/ES • brand voice + claim checks •        │
│  human approval queue (Attio/Slack) • suppression + consent check   │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         EXECUTION LAYER                             │
│  Instantly (email, secondary domain) • manual LinkedIn •            │
│  Cal.com booking • newsletter • content publishing                  │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      RESPONSE + LEARNING LAYER                      │
│  Reply triage • meeting notes • proposal draft • follow-up •        │
│  win/loss • weekly digest • content ideas from objections           │
└─────────────────────────────────────────────────────────────────────┘
```

### 5.3 Tool stack

| Need | Recommended | Alternative | Indicative cost | Notes |
|---|---|---|---|---|
| CRM | **Attio** | HubSpot Starter, Pipedrive | Free / $29/user/mo | Flexible objects: companies, people, engagements, partners, content |
| Email sending | **Instantly** | Smartlead, Lemlist | $37–97/mo | Use a secondary domain; warm up 2–4 weeks |
| Contact data | **Apollo** (start free) | Clay, Prospeo | $0–49/mo | Verify emails; respect opt-outs |
| Enrichment/signals | **Clay** (later) | Apollo, custom | $149+/mo | Add when you need trigger-based workflows |
| Orchestration | **n8n** | Make, Zapier | $0–25/mo | Self-host for control; cloud for convenience |
| Scheduling | **Cal.com** | Calendly | Free | Already supported by the site |
| Newsletter | **Loops** | Buttondown, Kit | $0–49/mo | Transactional + marketing in one place |
| Analytics | **PostHog** | Plausible, Umami | Free tier | Already integrated; enable cookieless |
| Forms | **Formspree** | Tally | $0–10/mo | Keep; add Tally for the scorecard if faster |
| Content scheduling | **Buffer** / Typefully | Manual | $0–18/mo | Optional; manual LinkedIn is fine initially |
| AI models | **OpenAI/Anthropic API** | Subscription chat | Usage-based | Use structured outputs and evals |
| Proposals | **Google Docs + e-sign** | PandaDoc | $0–19/mo | Add PandaDoc when volume justifies |
| WhatsApp | **Business App** | Meta BSP | Free / usage | Only after opt-in; API later |
| SEO/AEO monitoring | **Search Console + Bing** | Semrush, Ahrefs | Free / $139+ | Start free; add paid when content compounds |
| Uptime | **Upptime** | Better Stack | Free | Already configured |

### 5.4 Agent roster

| Agent | Input | Output | Tools | Human checkpoint |
|---|---|---|---|---|
| **Scout** | ICP, target list, triggers | Account brief + fit/trigger score | Apollo/Clay, web search, LinkedIn (manual) | Founder approves account list weekly |
| **Scribe** | Account brief, persona, language, proof asset | 2 email variants + 1 LinkedIn note | LLM, brand guide, claim checker | Founder approves every first touch |
| **Gatekeeper** | Draft, consent record, suppression list | Pass/fail + reason | CRM, suppression list, compliance rules | Hard block on missing consent/opt-out |
| **Triage** | Reply text | Category (positive, neutral, negative, opt-out) + suggested next action | LLM, CRM | Founder reviews positive/ambiguous replies |
| **Producer** | Article, transcript, notes | LinkedIn posts, newsletter section, carousel script, video script | LLM, brand guide | Founder edits before publishing |
| **Analyst** | CRM, PostHog, Search Console | Weekly pipeline + content digest, anomalies, next actions | n8n, Sheets, LLM | Founder reviews Monday |
| **Closer assistant** | Call transcript/notes | Summary, next steps, proposal draft, follow-up email | LLM, CRM, Docs | Founder edits and sends |
| **Onboarding assistant** | Signed SOW | Kickoff checklist, access requests, project plan draft | CRM, Docs, Drive | Founder reviews with client |

**Design rules:**

- Agents propose; humans dispose. No autonomous first contact.
- Every agent has a typed input/output schema and a small eval set.
- Every agent logs its prompt, model, output, and human decision.
- Brand voice and claim rules are enforced in code, not just in prompts.
- Agents never invent client names, metrics, or testimonials.
- Agents never send from the primary domain.

### 5.5 Five workflows to build first

#### Workflow 1 — Scorecard to CRM to nurture

```
Scorecard completion
  → calculate score + segment
  → show result + benchmark
  → optional email for full report
  → create/update Attio person + company
  → tag segment and score
  → send Loops sequence (report, relevant resource, fit call)
  → notify founder if score ≥ threshold
```

**Build effort:** 2–3 days. **Impact:** highest; captures intent you already earn.

#### Workflow 2 — Trigger-based account research

```
Weekly target list (20–30 accounts)
  → Scout enriches company + contacts
  → detect trigger (hiring, funding, tech change, leadership)
  → score fit + trigger
  → write account brief with 2 personalised angles
  → founder reviews and selects 10–15
  → Scribe drafts emails in EN/PT/ES
  → Gatekeeper checks consent, suppression, claims
  → founder approves
  → Instantly sends, 3 touches over 12 days
```

**Build effort:** 3–5 days. **Impact:** high, but only after the offer and proof assets exist.

#### Workflow 3 — Reply triage and booking

```
Reply received
  → Triage classifies intent
  → positive: notify founder + draft response + Cal.com link
  → neutral: add to nurture + suggest resource
  → negative: thank + suppress
  → opt-out: suppress immediately + log
  → update Attio stage and next step
  → daily digest to founder
```

**Build effort:** 1–2 days. **Impact:** saves time and prevents missed replies.

#### Workflow 4 — Content repurposing

```
New article published
  → Producer generates 6 LinkedIn posts, 1 newsletter section, 1 carousel outline, 1 short video script
  → brand/claim check
  → founder edits and schedules
  → links back to the article and one CTA
  → logs performance after 7 and 30 days
```

**Build effort:** 1–2 days. **Impact:** medium-high; multiplies every article.

#### Workflow 5 — Post-call to proposal

```
Call ends
  → transcript/notes ingested
  → Closer assistant summarises pain, impact, scope, objections, next steps
  → drafts proposal from template
  → founder edits and sends
  → CRM stage updated
  → follow-up sequence scheduled
  → win/loss reason captured
```

**Build effort:** 2–3 days. **Impact:** medium; improves close rate and consistency.

### 5.6 Data model (Attio)

| Object | Key fields |
|---|---|
| **Company** | Name, domain, industry, headcount, revenue band, country, tech stack, trigger, fit score, source, owner |
| **Person** | Name, title, email, LinkedIn, language, role in buying committee, consent basis, opt-out, last touch |
| **Engagement** | Type (Sprint, Proof Lab, Starter, Run), stage, value, start date, close date, source, loss reason |
| **Conversation** | Date, channel, summary, objections, next step, sentiment |
| **Partner** | Type, region, co-delivery model, referral terms, last contact |
| **Content** | Title, URL, pillar, CTA, downloads, leads, meetings influenced |
| **Consent record** | Email, basis (express/inferred), source URL, date, jurisdiction, opt-out date |

**Rules:**

- No contact enters an outbound sequence without a consent basis and source.
- Suppression list is global and checked at send time.
- Every engagement has a source and a next step.
- Every lost deal has a reason.
- Every content asset is linked to leads and meetings where possible.

### 5.7 Phased rollout

| Phase | Timing | Autonomy | What runs |
|---|---|---|---|
| **A. Instrumented manual** | Weeks 1–2 | Human does everything | CRM, calendar, analytics, scorecard, newsletter; no outbound automation |
| **B. Assisted outbound** | Weeks 3–6 | Agent drafts, human approves | Scout, Scribe, Gatekeeper; 20 accounts/week; Instantly sends |
| **C. Semi-autonomous** | Weeks 7–12 | Agent researches, drafts, triages; human approves first touch and positive replies | Add Triage, Producer, Analyst; 30 accounts/week; content repurposing |
| **D. Scaled** | Months 4–6 | Agent runs the process; human reviews exceptions | Add Closer assistant, partner workflow, benchmark; consider AI SDR only if volume >50 qualified conversations/month |

**Do not skip Phase A.** Automating an unproven motion produces more bad messages faster.

### 5.8 Guardrails and compliance

#### Australian Spam Act 2003

- Every commercial message needs consent: express or inferred.
- For B2B, inferred consent can apply when a work address is conspicuously published, there is no "no unsolicited messages" notice, and the message is relevant to the person's role.
- The sender bears the burden of proving consent. Record the source URL, date, and basis.
- Include accurate sender identification and a functional unsubscribe.
- Honour unsubscribe requests within 5 business days (faster in practice).
- Do not use purchased lists.
- Cap touches at 3–5 without engagement, then stop.
- Do not email to ask for consent.
- Check the Do Not Call Register before any AI voice or phone outreach.

#### GDPR / LGPD / LatAm

- For EU/Brazil contacts, document the legal basis (usually legitimate interest for B2B, consent for marketing).
- Include a privacy notice link in every message.
- Honour access, deletion, and objection requests.
- For WhatsApp, require explicit opt-in and use Meta-approved templates.
- Keep consent records exportable for ANPD or a supervisory authority.
- Do not transfer personal data to tools without a DPA.

#### Deliverability

- Send cold outbound from a **secondary domain** (e.g. `outbound.mimir...`), never the primary domain.
- Configure SPF, DKIM, and DMARC on the root and the outbound subdomain.
- Warm up 2–4 weeks: start at 10–20 emails/day, increase gradually.
- Cap at 30–50 emails per mailbox per day; 2–3 mailboxes per domain.
- Keep bounce rate <2% and spam complaints <0.3% (target <0.1%).
- Use one-click unsubscribe (RFC 8058) where applicable.
- Monitor placement weekly; pause any mailbox that slips.
- Do not use URL shorteners, tracking pixels in cold email, or misleading subject lines.
- Keep the primary domain clean for proposals, invoices, and client communication.

#### LinkedIn

- Automated connection requests and DMs violate LinkedIn's Terms of Service.
- Do not automate the founder's primary profile.
- Start with manual outreach: 15–20 connection requests/day, personalised notes, no pitch in the first message.
- If you later use a tool, use a dedicated account, conservative limits, and accept the risk of restriction.
- Never scrape or bulk-export profiles.

#### AI and brand

- Human review before any external send or publish.
- Claim checker blocks: "proven", "guaranteed", "production-ready", "compliant", "certified", invented metrics, client names without permission.
- No AI-generated case studies, testimonials, or logos.
- Disclose AI use where required by policy or contract.
- Keep prompts and outputs logged for audit.

### 5.9 Build vs buy recommendation

**Buy now:** Attio, Instantly, Apollo, Cal.com, Loops, PostHog, Google Workspace, n8n.
**Build now:** scorecard, research/drafting/triage workflows, content repurposing, weekly digest.
**Wait:** AI SDR platforms, LinkedIn automation, WhatsApp API, enterprise SEO tools, paid ads, custom data warehouse for GTM.

**Why not buy an AI SDR now?**

- The category is expensive (USD 900–2,000+/month) and still struggles to book meetings without a strong list, offer, and proof.
- Your differentiator is judgment and domain depth; a generic AI SDR will produce generic messages that damage a founder-led brand.
- You need a proven manual playbook first: which segment, which trigger, which message, which asset, which objection.
- Build the thin agents you actually need; you have the engineering capability to do it better and cheaper.

**When to reconsider:** after 90 days, if you have:
- A repeatable positive reply rate above 6%.
- At least 10 qualified conversations per month.
- A clear ICP and two working sequences.
- More volume than you can personally research and approve.

Then pilot one AI SDR for 4–6 weeks with capped volume, manual QA, and a pipeline-quality metric — not a meetings-booked metric.

---

## 6. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Founder time is consumed by delivery, GTM stalls | High | High | Timebox GTM to 10–12 h/week; automate research and drafting; publish on a fixed cadence |
| Outbound damages brand or deliverability | Medium | High | Secondary domain, small volume, human approval, consent records, easy opt-out |
| No case studies because clients withhold permission | High | High | Anonymise, aggregate, describe deliverables and decisions, offer review before publishing |
| Product is oversold before it is ready | Medium | High | Label technical previews; sell the diagnostic, not the platform; show real screenshots |
| Too many offers confuse buyers | High | Medium | Consolidate to one front door; one primary CTA per page |
| Content quality drops with AI assistance | Medium | Medium | Human edit every piece; brand voice guide; claim checker; fewer, better pieces |
| Compliance breach (Spam Act, LGPD) | Low–Medium | High | Consent records, legal review, suppression list, no purchased lists, no WhatsApp without opt-in |
| Tool sprawl and cost creep | Medium | Medium | One stack for 90 days; review monthly; cancel anything not used weekly |
| Domain/trademark conflict | Low | High | Check IP Australia/INPI and domain availability before purchase |
| Website replatform distracts from selling | Medium | Medium | Keep the static site; add domain, analytics, and capture only; replatform later |
| LatAm expansion spreads focus | Medium | Medium | Australia first; Brazil as a partner-led second market; one corridor narrative |

---

## 7. Decisions needed

1. **Primary market for the next 6 months:** Australia first (recommended), Brazil first, or both equally?
2. **Entry offer:** consolidate the audit into a single Readiness Sprint (recommended), or keep the audit and the sprint as separate products?
3. **Domain:** `mimirsoftwarefactory.com` (exact, long) vs `mimirfactory.com` (shorter) vs `mimir.com.au` (local)? Check availability and trademark first.
4. **Pricing posture:** keep "no public prices" and add an engagement guide (recommended), or publish indicative ranges?
5. **GTM budget:** lean (~USD 50–200/month) or growth (~USD 400–550/month)?
6. **Risk appetite for outbound:** email-only with manual LinkedIn (recommended), or add LinkedIn automation later?
7. **Product storytelling:** invest in a demo video and screenshots now, or after the first paid Readiness Sprints?
8. **Content workflow:** move articles to MDX now (recommended) or after the first 3 new articles?

---

## 8. Next ten actions

| # | Action | Owner | Effort | Impact |
|---|---|---|---|---|
| 1 | Register the domain and set up branded email | Founder | 1–2 h | Very high |
| 2 | Activate PostHog, Search Console, Bing, Cal.com | Founder | 1 h | Very high |
| 3 | Create Attio CRM and import existing contacts | Founder | 2 h | High |
| 4 | Build the Readiness Scorecard (v1, client-side) | Founder + build agent | 3–5 days | Very high |
| 5 | Write 3 anonymised engagement notes | Founder | 2–3 days | Very high |
| 6 | Publish the engagement guide and security page | Founder | 2–3 days | High |
| 7 | Move articles to MDX and add RSS + `llms.txt` | Build agent | 2–3 days | Medium |
| 8 | Launch the newsletter and a weekly cadence | Founder | 1 day + ongoing | High |
| 9 | Build the first outbound workflow (Scout + Scribe + approval) | Founder + build agent | 3–5 days | High |
| 10 | Start the 90-day content and outbound cadence | Founder | ongoing | Very high |

---

## Appendix A — Pre-launch checklist

### Website

- [ ] Custom domain live; `github.io` redirects
- [ ] Branded email; SPF/DKIM/DMARC on the root domain
- [ ] `NEXT_PUBLIC_SITE_URL` and all canonical/schema URLs updated
- [ ] PostHog key set; cookieless tracking enabled; events verified
- [ ] Search Console and Bing verified; sitemap submitted
- [ ] Cal.com link live; booking event tested
- [ ] Contact form tested end-to-end; thank-you page tracked
- [ ] Newsletter capture tested; welcome email delivered
- [ ] Scorecard tested on mobile; result email delivered
- [ ] `llms.txt`, RSS, and sitemap include new content
- [ ] 404 page offers useful routes
- [ ] Security page and privacy policy link to subprocessors
- [ ] Social previews (OG images) verified for all key pages
- [ ] Lighthouse and axe checks pass

### Sales

- [ ] ICP and anti-ICP written down
- [ ] One-page offer summary for each service
- [ ] 3 engagement notes published
- [ ] Sample Readiness Sprint report ready
- [ ] Proposal and SOW templates ready
- [ ] Security questionnaire ready
- [ ] CRM stages and fields configured
- [ ] Consent and suppression lists configured
- [ ] Outbound sequences written and reviewed
- [ ] Weekly pipeline review scheduled

### Measurement

- [ ] Dashboard with traffic, downloads, scorecard completions, leads, meetings, proposals, wins
- [ ] UTM convention documented
- [ ] Source attribution on every engagement
- [ ] Weekly digest automated
- [ ] Monthly review scheduled

---

## Appendix B — Sources and caveats

**Repository evidence:** `README.md`, `docs/NEXT-ACTIONS.md`, `docs/SHORT-TERM-IMPLEMENTATION-PLAN.md`, `lib/i18n/dictionaries/en.ts`, `lib/i18n/routes.ts`, `lib/schema.ts`, `lib/site.ts`, built `out/` export at commit `89e2e41`.

**Desk research (December 2026):**

- Outbound stack comparisons: Clay, Instantly, Smartlead, Apollo, lemlist (2026 vendor and review comparisons).
- AI SDR comparisons: 11x, Artisan, AiSDR, Regie.ai (2026 pricing and risk analyses).
- CRM comparisons: Attio, HubSpot, Pipedrive (2026 reviews).
- Australian Spam Act 2003: ACMA guidance and 2026 B2B cold email analyses.
- Deliverability: Google/Yahoo 2024 bulk sender rules and Microsoft 2025 requirements, as summarised in 2026 guides.
- LinkedIn automation risk: 2026 analyses of HeyReach, Expandi, Dripify, Waalaxy; LinkedIn Terms of Service.
- WhatsApp Business API and LGPD: 2026 Brazil and LatAm compliance guides.
- AEO/GEO: 2026 generative engine optimization guides and `llms.txt` practice.

**Caveats:**

- Tool pricing and features change frequently. Verify before purchase.
- Compliance summaries are not legal advice. Have a lawyer review outbound, privacy, and contract terms for Australia and Brazil before scaling.
- Market targets are planning assumptions, not forecasts. Adjust after 90 days of real data.
- The website assessment is based on the repository and built export, not on a live Lighthouse run or live analytics.

---

## Appendix C — What "good" looks like in 12 months

- A custom domain, branded email, and a site that loads in under 2 seconds on mobile.
- 30–40 indexed pages, including 3 case studies, 6 comparison/industry pages, 12 articles, and 20 resources.
- A newsletter with 600–1,000 subscribers and a 35–45% open rate.
- 20–30 qualified conversations per month, 8–12 paid engagements in the year, and a repeatable partner channel.
- A GTM system that researches, drafts, triages, and reports — with a human approving every first touch.
- A data-foundation product with a real demo, two reference customers, and a waitlist for the next lane.
- A clear answer to "why Mímir?" that a buyer can repeat to their boss in one sentence.
