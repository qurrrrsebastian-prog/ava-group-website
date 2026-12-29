const EXPERIENCE = [
  {
    period: 'Desember 2026 sampai sekarang',
    role: 'Business Systems Analyst (Analis Direksi & IT)',
    place: 'PT Weleri Bersaudara Semesta (WBS), paruh waktu',
    desc: 'Menyiapkan laporan dan dashboard untuk direksi, sambil tetap memimpin pengembangan ERP perusahaan.',
  },
  {
    period: 'Juli sampai Desember 2026',
    role: 'IT & Digital Transformation',
    place: 'PT Weleri Bersaudara Semesta (WBS), paruh waktu',
    desc: 'Memimpin ERP yang menyatukan stok, penjualan, dan keuangan. Dipakai sejak Juli 2026 dan menjadi catatan utama perusahaan sejak September.',
  },
  {
    period: 'April 2026 sampai sekarang',
    role: 'Head of Business & Growth',
    place: 'PT Ratu Karmel Rope Access Indonesia (RKARI), paruh waktu',
    desc: 'Mengurus pengembangan bisnis, estimasi biaya, dan harga penawaran untuk disetujui pemilik. Juga menyusun laporan kas dan anggaran proyek, serta mengelola Google Ads dan situs perusahaan.',
  },
  {
    period: 'Maret 2026 sampai sekarang',
    role: 'Founder',
    place: 'AVA.Group, studio pribadi',
    desc: 'Dimulai sebagai inisiatif mahasiswa. Sekarang saya menjalankannya sendiri, untuk mengubah masalah kerja sehari-hari menjadi sistem yang bisa dipakai.',
  },
  {
    period: '2025 sampai sekarang',
    role: 'S1 Sistem Informasi',
    place: 'Universitas Budi Luhur, Jakarta',
    desc: 'Proyek kuliah mencakup UI/UX, pemrograman web, dan machine learning dasar.',
  },
]

export default function About() {
  return (
    <section className="border-t border-ava-border py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="section-label">Tentang saya</p>
            <h2 className="section-title">Saya mengarahkan, AI mempercepat</h2>
            <p className="section-intro max-w-[480px]">
              Mahasiswa Sistem Informasi di Jakarta. Saya bekerja paruh waktu di
              PT WBS dan PT RKARI, sambil menjalankan AVA sendiri.
            </p>
          </div>

          <ul className="border-t border-ava-border">
            {EXPERIENCE.map((item) => (
              <li
                key={item.role}
                className="grid gap-x-6 gap-y-2 border-b border-ava-border py-5 sm:grid-cols-[136px_1fr]"
              >
                <p className="text-[15px] leading-6 text-ava-subtle">
                  {item.period}
                </p>
                <div>
                  <h3 className="text-[19px] font-semibold leading-6">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[15px] leading-6 text-ava-subtle">
                    {item.place}
                  </p>
                  <p className="mt-2 text-[16px] leading-7 text-ava-muted">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
