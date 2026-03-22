import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { LenisProvider } from '@/components/shared/LenisProvider'
import { CustomCursor } from '@/components/shared/CustomCursor'
import { Navbar } from '@/components/layout/Navbar'
import './globals.css'


export const metadata: Metadata = {
  title: 'Amir — Computer Engineer & Creative Developer',
  description: 'Portfolio of Amir, Computer Engineering student at GUC, building web experiences at the intersection of engineering and design.',
  openGraph: {
    title: 'Amir — Portfolio',
    description: 'Computer Engineer & Creative Developer',
    images: ['/og-image.png'],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <LenisProvider />
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
