import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import Toaster from '@/components/Toaster'
import Script from 'next/script'
const outfit = Outfit({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Ububiko',
    template: '%s | Ububiko',
  },
  description: 'Sisiteme yo gucunga ububiko n’igurisha',
  metadataBase: new URL('https://boutique.vercel.app'),
  alternates: { canonical: '/' },
  keywords: ['Ububiko', 'Ibigurishwa', 'Ibicuruzwa', 'Raporo', 'Market', 'Boutique', 'Inventory', 'Sales', 'Rwanda'],
  icons: {
    icon: '/assets/logo.svg',
    shortcut: '/assets/logo.svg',
    apple: '/assets/logo.svg',
  },
  openGraph: {
    title: 'Ububiko — Sisiteme yo gucunga ububiko n’igurisha',
    description: 'Gucunga ibicuruzwa, ibigurishwa, abakozi na raporo bya buri munsi, by’icyumweru n’ukwezi.',
    url: 'https://boutique.vercel.app',
    siteName: 'Ububiko',
    locale: 'rw_RW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ububiko — Sisiteme yo gucunga ububiko n’igurisha',
    description: 'Gucunga ibicuruzwa, ibigurishwa, abakozi na raporo bya buri munsi, by’icyumweru n’ukwezi.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#0ea5e9',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="rw">
      <body className={`${outfit.className} bg-white text-neutral-900`}>
        <Script id="ld-org" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Ububiko',
            url: 'https://boutique.vercel.app',
            logo: 'https://boutique.vercel.app/icon.png'
          })}
        </Script>
        <Script id="ld-website" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Ububiko',
            url: 'https://boutique.vercel.app',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://boutique.vercel.app/products?query={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          })}
        </Script>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
