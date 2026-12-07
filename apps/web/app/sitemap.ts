import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

/** Served at /sitemap.xml and submitted in Google Search Console. Add new public pages here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly',
  ) => ({ url: `${SITE.url}${path}`, lastModified, changeFrequency, priority })

  return [
    page('/', 1),
    page('/book', 0.9),
    page('/services', 0.9),
    page('/business', 0.9),
    page('/residential', 0.9),
    page('/pricing', 0.8),
    page('/about', 0.6),
    page('/contact', 0.6),
    page('/portfolio', 0.6),
    page('/portfolio/laguna-hills', 0.5),
    page('/portfolio/buena-park', 0.5),
    page('/portfolio/rancho-mission-viejo', 0.5),
    page('/privacy', 0.2, 'yearly'),
    page('/terms', 0.2, 'yearly'),
  ]
}
