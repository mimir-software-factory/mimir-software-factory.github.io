# Uptime monitoring with Upptime

This folder holds the Upptime configuration for this site. Upptime must run in its
own repository because it uses GitHub Actions, Issues and Pages together.

1. Create a repository from <https://github.com/upptime/upptime> under the
   `mimir-software-factory` organisation, named `upptime`.
2. Copy `.upptimerc.yml` from this folder into the root of that repository.
3. Enable GitHub Pages for the `upptime` repository (Source: GitHub Actions).
4. Run the `Setup` workflow once, or push the config to trigger it.

The default template checks every five minutes, records response times and opens a
GitHub issue when a site is down. No server or paid plan is required.
