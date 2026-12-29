const STEPS = [
  {
    title: 'Dengar dulu',
    desc: 'Saya bicara dengan orang yang mengerjakannya, lalu menulis aturannya sebelum ada yang dibangun.',
  },
  {
    title: 'Beri AI buku aturan',
    desc: 'Aturan, keputusan, dan kesalahan lama ditulis supaya setiap sesi AI membacanya lebih dulu.',
  },
  {
    title: 'Bangun bertahap',
    desc: 'Claude Code menulis sebagian besar kode. GPT menjadi pembanding.',
  },
  {
    title: 'Cocokkan hasilnya',
    desc: 'Angka di sistem dibandingkan dengan dokumen asli dan stok di gudang.',
  },
]

export default function Process() {
  return (
    <section className="bg-ava-blue py-20 text-white selection:bg-white selection:text-ava-blue lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <h2 className="font-display text-[52px] font-extrabold leading-[0.88] tracking-[-0.03em] sm:text-[88px]">
          Cara saya bekerja
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-white pt-4">
              <p className="font-system text-[56px] leading-[48px]">{i + 1}</p>
              <h3 className="mt-4 text-[20px] font-semibold leading-7">
                {step.title}
              </h3>
              <p className="mt-2 text-[17px] leading-7 text-white/90">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-16 max-w-[1000px] text-balance font-hand text-[32px] leading-10 sm:text-[48px] sm:leading-[56px]">
          AI bisa menulis kodenya. Tapi ia tidak tahu bahwa barang di satu surat
          jalan bisa dikirim dalam dua tahap. Menemukan aturan seperti itu tugas saya.
        </p>
      </div>
    </section>
  )
}
