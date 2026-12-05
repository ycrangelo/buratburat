import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', display: 'swap' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'lumang kodak - ian',
  description: 'A love letter, saved here just for you.',
  icons: {
    icon: [
      { url: '/sangkalbo.jpg', media: '(prefers-color-scheme: light)' },
      { url: '/sangkalbo.jpg', media: '(prefers-color-scheme: dark)' },
      { url: '/sangkalbo.jpg', type: 'image/svg+xml' },
    ],
    apple: '/sangkalbo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f0e7',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${cormorant.variable} ${dmSans.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
