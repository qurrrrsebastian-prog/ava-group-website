import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AVA.Group — Built by Students. Powered by AI.',
  description:
    'Student-led AI & Technology Collective. Solusi AI, website, dan digital marketing untuk UMKM dan corporate Indonesia.',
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
    title: 'AVA.Group — Built by Students. Powered by AI.',
    description:
      'Student-led AI & Technology Collective. 19 projects built, 1 enterprise client served.',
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
