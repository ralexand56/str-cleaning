import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

/** Served at /robots.txt. Keeps search engines out of the signed-in and private pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/worker', '/account', '/messages', '/sign-in', '/api'],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
