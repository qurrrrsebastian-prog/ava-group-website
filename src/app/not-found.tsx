import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Halaman tidak ditemukan | AVA.Group' }

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1280px] flex-col items-start justify-center px-6">
      <p className="font-system text-[96px] leading-none text-ava-blue">404</p>
      <h1 className="section-title">Halaman ini tidak ada</h1>
      <p className="section-intro">Alamatnya mungkin salah ketik atau sudah berubah.</p>
      <Link href="/" className="btn-primary mt-8">
        Kembali ke beranda
      </Link>
    </main>
  )
}
