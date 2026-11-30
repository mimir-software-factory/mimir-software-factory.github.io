# Security policy

## Supported versions

This repository contains a static marketing site. The `main` branch is the
supported version; deployments are built from it by GitHub Actions.

## Reporting a vulnerability

Do not open a public issue for a security problem. Email
**mimirsoftwarefactory@gmail.com** with:

- what you found and where;
- steps to reproduce;
- the impact you believe it has;
- whether you want public credit.

You will receive an acknowledgement within two business days. Please allow
time to investigate and ship a fix before disclosing publicly.

## Scope

In scope:

- the published site and its build pipeline;
- client-side scripts, forms and analytics configuration;
- dependency and supply-chain issues;
- leaked credentials in the repository or build output.

Out of scope:

- denial of service against GitHub Pages;
- social engineering;
- findings that require a compromised browser or extension;
- automated scanner output without a reproducible impact.

## Secret handling

- No secret belongs in the repository. `NEXT_PUBLIC_*` values are public by
  definition and are inlined at build time.
- `gitleaks` runs on the staged diff before every commit and on the full
  repository before every push. The binary is pinned and checksum-verified.
- Real secrets, if ever needed, must be GitHub Actions secrets and consumed at
  build time only. The current site needs none.
- `.env.local` is ignored by git. Never commit it.

## Dependency policy

- `npm audit signatures` runs before deployment. It is advisory in CI because
  the attestation lookup can be transient on runners, and blocking in the
  pre-commit gate when a commit changes dependencies.
- `npm audit --omit=dev --audit-level=high` blocks high and critical production
  advisories in both CI and the pre-commit gate.
- Dependabot groups production and development updates weekly.
- Dev-only advisories that cannot affect the static output are still fixed
  when a compatible patch exists.

## Analytics and privacy

PostHog is optional and disabled unless a project key is configured. When
enabled it runs in cookieless mode:

- no cookies or local storage;
- no person profiles;
- no session recording;
- no autocapture;
- `respect_dnt` enabled.

See [docs/REQUIRED-SETUP.md](./docs/REQUIRED-SETUP.md#1-posthog-analytics) for
the project settings this depends on.

## Forms

The contact form posts to Formspree. It includes a honeypot field, client-side
validation, a consent checkbox and a localized error path. No form submission
is stored in this repository or in the static build.

## Hosting

The site is a static export hosted on GitHub Pages. There is no server runtime,
database or API route in this repository, which removes most server-side
attack surface. GitHub is responsible for TLS and edge availability.
