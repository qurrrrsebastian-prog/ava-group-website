import type { Metadata } from 'next'
import { Instrument_Sans, Kalam } from 'next/font/google'
import './globals.css'

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans' })
const hand = Kalam({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-hand',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ava-group.vercel.app'),
  title: 'AVA.Group — Avatar Putra Sigit',
  description:
    'Pahami orangnya, baru bangun sistemnya. Studio pribadi Avatar Putra Sigit.',
  keywords: [
    'AVA.Group',
    'AI',
    'Technology',
    'Digital Marketing',
    'Web Development',
    'Indonesia',
  ],
  authors: [{ name: 'Avatar Putra Sigit' }],
  openGraph: {
    title: 'AVA.Group — Avatar Putra Sigit',
    description:
      'Pahami orangnya, baru bangun sistemnya. Studio pribadi Avatar Putra Sigit.',
    type: 'website',
    locale: 'id_ID',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${sans.variable} ${hand.variable}`}>
      <body className="bg-ava-paper font-sans text-ava-text antialiased">
        {children}
      </body>
    </html>
  )
}
