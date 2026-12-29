import type { Metadata } from 'next'
import {
  Covered_By_Your_Grace,
  Darker_Grotesque,
  Handjet,
  Host_Grotesk,
} from 'next/font/google'
import './globals.css'

// Handwriting stands for people, pixels stand for the system.
const sans = Host_Grotesk({ subsets: ['latin'], variable: '--font-sans' })
const display = Darker_Grotesque({
  subsets: ['latin'],
  weight: '800',
  variable: '--font-display',
})
const hand = Covered_By_Your_Grace({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-hand',
})
const system = Handjet({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-system',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ava-group.vercel.app'),
  alternates: { canonical: '/' },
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
    <html lang="id" className={`${sans.variable} ${display.variable} ${hand.variable} ${system.variable}`}>
      <body className="bg-ava-paper font-sans text-ava-text antialiased">
        {children}
      </body>
    </html>
  )
}
