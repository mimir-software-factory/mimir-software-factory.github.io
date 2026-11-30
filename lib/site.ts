export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://mimir-software-factory.github.io'

export const siteEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'mimirsoftwarefactory@gmail.com'

export const formspreeEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xeozwaad'

export const calLink = process.env.NEXT_PUBLIC_CAL_LINK || ''

export const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY || ''
export const posthogHost =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com'

export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''

export const bingSiteVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || ''

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/company/mimir-software-factory/',
  github: 'https://github.com/mimir-software-factory',
  founderLinkedin: 'https://www.linkedin.com/in/leandroalveso/',
} as const

export const company = {
  name: 'Mímir Software Factory',
  legalName: 'Mímir Software Factory',
  foundingDate: '2024',
  location: 'Sydney, Australia',
  regions: ['Sydney', 'Australia', 'Brazil', 'Latin America'],
} as const
