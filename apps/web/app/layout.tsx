import type { Metadata } from 'next'
import { AmplifyProvider } from '@/components/AmplifyProvider'
import Footer from '@/components/Footer'
import { SourceTracker } from '@/components/SourceTracker'
import { SERVICE_AREA_CITIES } from '@/lib/booking/serviceArea'
import { SITE } from '@/lib/site'
import './globals.css'

const DESCRIPTION =
  'Airbnb, vacation rental and house cleaning in Orange County and the South Bay: turnovers, deep cleaning, move-in and move-out, and post-construction cleaning. Get an instant price and book online.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'STR Cleaning Crew | Airbnb & Short-Term Rental Cleaning in Orange County',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_US',
    // Picture shown when a link to the site is shared (WhatsApp, iMessage, Facebook).
    images: [{ url: '/images/link-preview.jpg', width: 1200, height: 630, alt: 'STR Cleaning Crew' }],
  },
  icons: {
    icon: '/images/logo.webp',
    apple: '/images/logo.webp',
  },
}

/** Business details in the format Google reads (schema.org), on every page. */
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  description: DESCRIPTION,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/images/7G2A8406.webp`,
  logo: `${SITE.url}/images/logo.webp`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: 'US',
  },
  areaServed: SERVICE_AREA_CITIES.map((name) => ({ '@type': 'City', name: `${name}, CA` })),
  sameAs: [SITE.instagramUrl],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <SourceTracker />
        <AmplifyProvider>
          {children}
          <Footer />
        </AmplifyProvider>
      </body>
    </html>
  )
}
