import Script from 'next/script'
import { plausibleDomain } from '@/lib/site'

export function Analytics() {
  if (!plausibleDomain) return null
  return (
    <Script
      defer
      data-domain={plausibleDomain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  )
}
