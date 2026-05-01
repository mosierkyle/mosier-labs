import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mosier Labs',
    short_name: 'Mosier Labs',
    description: 'A collection of projects built by Kyle Mosier',
    start_url: '/',
    display: 'standalone',
    background_color: '#0C0C0D',
    theme_color: '#F4845F',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
