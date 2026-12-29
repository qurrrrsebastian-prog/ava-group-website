import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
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
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`scroll-smooth ${inter.variable}`}>
      <body
        className={`${inter.className} bg-ava-dark text-ava-text antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
