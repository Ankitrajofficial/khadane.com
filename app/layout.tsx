import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import StickyCTA from '@/components/StickyCTA'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://khadane.com'),
  title: {
    default: 'KHADANE™ — The sandstone catalogue of Dhakar Stones Group. Bijolia, Rajasthan. Since 1972.',
    template: '%s · KHADANE™',
  },
  description:
    'KHADANE™ is the customer-facing trade brand of Dhakar Stone Impex, the export operation within the Dhakar family enterprise. Twenty-one sandstone varieties across fourteen formats. Quarried in Bijolia, Rajasthan.',
  keywords: [
    'Indian sandstone',
    'Bijolia sandstone',
    'Rajasthan sandstone',
    'sandstone export',
    'natural stone',
    'paving slabs',
    'Kandla Grey',
    'Autumn Brown',
    'Raj Green',
    'KHADANE',
    'Mohan Lal & Sons',
    'Dhakar Stones Group',
  ],
  authors: [{ name: 'KHADANE™ · Dhakar Stones Group' }],
  creator: 'Dhakar Stones Group',
  publisher: 'Dhakar Stone Impex',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://khadane.com',
    siteName: 'KHADANE™',
    title: 'KHADANE™ — The sandstone catalogue of Dhakar Stones Group',
    description:
      'Twenty-one sandstone varieties across fourteen formats. Quarried in Bijolia, Rajasthan. Since 1972.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'KHADANE™ — Bijolia, Rajasthan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KHADANE™ — Bijolia sandstone, exported direct.',
    description: 'Twenty-one varieties across fourteen formats. Since 1972.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} ${jetbrains.variable}`}>
      <body className="bg-warm-white text-obsidian">
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyCTA />
      </body>
    </html>
  )
}
