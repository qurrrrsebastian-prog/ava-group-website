const MILESTONES = [
  { date: 'Maret 2026', title: 'AVA.Group dimulai' },
  { date: 'Juni 2026', title: 'Proyek belajar data dan AI' },
  { date: 'Juli 2026', title: 'ERP perusahaan distribusi mulai dipakai' },
]

export default function About() {
  return (
    <section id="about" className="border-t border-ava-border py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="section-label">Tentang saya</p>
          <h2 className="section-title">Saya mengarahkan, AI mempercepat</h2>
          <p className="section-intro max-w-[480px]">
            Mahasiswa Sistem Informasi di Jakarta yang membangun sistem untuk
            bisnis.
          </p>
        </div>

        <div>
          <div className="space-y-5 text-[16px] leading-7 text-ava-muted">
            <p>
              AVA.Group dimulai pada Maret 2026 sebagai inisiatif mahasiswa.
              Sekarang saya menjalankannya sendiri.
            </p>
            <p>
              Pekerjaan utama saya adalah ERP untuk distributor alat kesehatan.
              Tim gudang, sales, dan keuangan memakainya setiap hari.
            </p>
            <p>
              Claude Code menulis sebagian besar kode, dan GPT menjadi
              pembanding. Bagian saya adalah memahami masalahnya, menetapkan
              aturan, dan memeriksa hasilnya.
            </p>
          </div>

          <dl className="mt-10 border-t border-ava-border text-[15px] leading-6">
            {MILESTONES.map((m) => (
              <div
                key={m.date}
                className="grid grid-cols-[104px_1fr] gap-4 border-b border-ava-border py-3"
              >
                <dt className="text-ava-subtle">{m.date}</dt>
                <dd>{m.title}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
