import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'STRADA — Premium Creative House | New Cairo, Egypt',
    template: '%s | STRADA',
  },
  description:
    'STRADA is a premium creative house based in New Cairo, Egypt. We offer production studio, cyclorama, music studio, content & podcast production, and community building.',
  keywords: [
    'STRADA',
    'creative house',
    'production studio',
    'music studio',
    'podcast',
    'New Cairo',
    'Egypt',
    'cyclorama',
    'content creation',
    'creative agency Egypt',
  ],
  authors: [{ name: 'STRADA' }],
  creator: 'STRADA',
  metadataBase: new URL('https://stradahouse.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stradahouse.com',
    siteName: 'STRADA',
    title: 'STRADA — Premium Creative House',
    description:
      'A premium creative house in New Cairo, Egypt. Production. Music. Content. Community.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'STRADA Creative House',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STRADA — Premium Creative House',
    description: 'Production. Music. Content. Community. New Cairo, Egypt.',
    images: ['/og-image.jpg'],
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
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
