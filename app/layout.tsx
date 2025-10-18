import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Transmog Temple - Destiny 2 Fashion Hub',
  description: 'Build, showcase, and rate Guardian outfits. Discover shader combinations and participate in weekly fashion events.',
  keywords: 'Destiny 2, fashion, transmog, shaders, armor, guardian, customization',
  authors: [{ name: 'Abdullaziz Said (Azizo)' }],
  openGraph: {
    title: 'Transmog Temple - Destiny 2 Fashion Hub',
    description: 'Build, showcase, and rate Guardian outfits. Discover shader combinations and participate in weekly fashion events.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
