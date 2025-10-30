import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://boutique.vercel.app'
  const now = new Date().toISOString()
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/login`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/dashboard`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/products`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/sales`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/employees`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/reports`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ]
}
