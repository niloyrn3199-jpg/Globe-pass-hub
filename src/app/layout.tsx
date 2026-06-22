import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DisclaimerBanner from '@/components/DisclaimerBanner'
import CookieConsent from '@/components/CookieConsent'
import content from '@/data/CONTENT.json'

export const metadata: Metadata = {
  title: content.seo.home.title,
  description: content.seo.home.description,
  metadataBase: new URL('https://globepasshub.com'),
  openGraph: {
    title: content.seo.home.title,
    description: content.seo.home.description,
    url: 'https://globepasshub.com',
    siteName: content.site.name,
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager - Add your GTM ID */}
        {/* Meta Pixel - Add your Pixel ID */}

        {/* JSON-LD Schema - explicitly identifies the site as a private LocalBusiness, NOT a government entity */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://globepasshub.com/#organization',
              name: content.site.legalEntity,
              alternateName: content.site.name,
              legalName: content.site.legalEntity,
              description:
                'Independent private third-party assistance service for Canada eTA applications. Not affiliated with the Government of Canada.',
              url: 'https://globepasshub.com',
              email: content.contact.email,
              disambiguatingDescription:
                'OpenGov Services LLC (GlobePassHub) is a private commercial service provider. We are NOT a government agency and are NOT affiliated with the Government of Canada or Immigration, Refugees and Citizenship Canada (IRCC).',
              address: {
                '@type': 'PostalAddress',
                streetAddress: `${content.contact.address.line1}, ${content.contact.address.line2}`,
                addressLocality: content.contact.address.city,
                addressRegion: content.contact.address.state,
                postalCode: content.contact.address.zip,
                addressCountry: 'US',
              },
              areaServed: 'Worldwide',
              serviceType: 'Travel document application assistance',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <DisclaimerBanner />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
