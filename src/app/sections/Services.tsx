const SERVICES = [
  {
    title: 'Sistem bisnis',
    desc: 'Stok, penjualan, dan keuangan dalam satu sistem, disusun dari cara kerja tim Anda.',
    tools: 'Laravel, Filament, MySQL',
  },
  {
    title: 'Website',
    desc: 'Profil perusahaan, landing page, dan aplikasi web.',
    tools: 'Next.js, Tailwind',
  },
  {
    title: 'Otomasi dengan AI',
    desc: 'Tanya jawab dokumen, pengolahan teks, dan tugas berulang.',
    tools: 'Claude, GPT, Python',
  },
  {
    title: 'Pelacakan lead',
    desc: 'Pencatatan prospek dari Google Ads lewat WhatsApp dan formulir.',
    tools: 'Google Ads, WhatsApp',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <p className="section-label">Layanan</p>
        <h2 className="section-title">Yang bisa saya bantu</h2>
        <p className="section-intro">
          Dimulai dari masalahnya, bukan dari teknologinya.
        </p>

        <ul className="mt-12 border-t border-ava-border">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="grid gap-2 border-b border-ava-border py-6 md:grid-cols-[4fr_5fr_3fr] md:items-center md:gap-8"
            >
              <h3 className="font-display text-[30px] font-extrabold leading-8 tracking-[-0.02em] sm:text-[36px]">
                {s.title}
              </h3>
              <p className="text-[17px] leading-7 text-ava-muted">{s.desc}</p>
              <p className="text-[15px] leading-6 text-ava-subtle md:text-right">
                {s.tools}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
