import Script from 'next/script'
import { posthogHost, posthogKey } from '@/lib/site'

/**
 * PostHog analytics, loaded only when a project key is configured.
 *
 * The site runs in a privacy-friendly mode:
 * - `persistence: 'memory'` keeps identifiers in memory only (no cookies,
 *   no localStorage), so each page load is a fresh session.
 * - session recording is disabled by default to keep the page light.
 * - autocapture is disabled; only the explicit `data-track` events fire.
 */
const snippet = `
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init(${JSON.stringify(posthogKey)}, {
  api_host: ${JSON.stringify(posthogHost)},
  persistence: 'memory',
  person_profiles: 'identified_only',
  capture_pageview: true,
  capture_pageleave: false,
  autocapture: false,
  disable_session_recording: true,
  respect_dnt: true,
});
`

export function Analytics() {
  if (!posthogKey) return null
  return (
    <Script id="posthog-init" strategy="afterInteractive">
      {snippet}
    </Script>
  )
}
