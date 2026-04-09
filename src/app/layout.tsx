import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import './styles/brand-tokens.css'
import './globals.css'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Uraan AI — Command the Uncharted',
    template: '%s | Uraan AI',
  },
  description:
    'Uraan AI is a vertically integrated defense and intelligence technology company — building C4ISR systems, UAV platforms, and hardware entirely in-house for global deployment.',
  openGraph: {
    title: 'Uraan AI — Command the Uncharted',
    description: "South Asia's sovereign defense technology company.",
    url: 'https://uraanai.com',
    siteName: 'Uraan AI',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uraan AI — Command the Uncharted',
    images: ['/brand/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="light">
      <body
        className="marketing-site antialiased"
        style={{
          backgroundColor: '#F0F2F0',
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
