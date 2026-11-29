import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mímir Software Factory',
    short_name: 'Mímir',
    description:
      'Data and AI engineering for growing companies in Australia and Latin America.',
    start_url: '/',
    display: 'standalone',
    background_color: '#061225',
    theme_color: '#061225',
    lang: 'en-AU',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
