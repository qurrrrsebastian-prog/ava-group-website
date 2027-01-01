import { ArrowUpRight, ChevronDown } from 'lucide-react'
import ProjectPreview, {
  ErpFlow,
  type PreviewKind,
} from '../components/ProjectPreview'

const GITHUB = 'https://github.com/qurrrrsebastian-prog'
const PORTFOLIO = 'https://qurrrrsebastian-prog.github.io/portofolio-wbs'

const ERP_FACTS = [
  { value: '34', label: 'modul' },
  { value: '49', label: 'halaman laporan dan alat bantu' },
  { value: '860+', label: 'tes otomatis' },
]

const PROJECTS: {
  name: string
  desc: string
  tech: string
  repo: string
  preview: PreviewKind
}[] = [
  {
    name: 'Enterprise RAG with RBAC',
    desc: 'Tanya jawab dokumen yang jawabannya mengikuti peran pengguna.',
    tech: 'Python, Streamlit, Groq',
    repo: 'enterprise-rag-rbac',
    preview: 'rag',
  },
  {
    name: 'Text-to-SQL Agent',
    desc: 'Pertanyaan bahasa sehari-hari diubah menjadi kueri SQL.',
    tech: 'Python, LangChain, SQLite',
    repo: 'text-to-sql-agent',
    preview: 'sql',
  },
  {
    name: 'Multi-Agent Research',
    desc: 'Agen peneliti, penulis, dan editor yang bekerja berurutan.',
    tech: 'Python, LangChain, Groq',
    repo: 'multi-agent-research',
    preview: 'agents',
  },
  {
    name: 'Registrasi Seminar',
    desc: 'Proyek kuliah: pendaftaran, tiket QR, absensi, dan sertifikat.',
    tech: 'Laravel, MySQL',
    repo: 'seminar-laravel',
    preview: 'seminar',
  },
  {
    name: 'Jakarta Rental Dashboard',
    desc: 'Dasbor analisis harga sewa dengan data contoh.',
    tech: 'Python, Streamlit, Plotly',
    repo: 'jakarta-rental-dashboard',
    preview: 'rental',
  },
]

const MORE = [
  {
    group: 'Aplikasi AI',
    items: [
      ['rag-document-qa', 'Tanya jawab isi dokumen beserta sumbernya'],
      ['youtube-summarizer', 'Ringkasan video YouTube'],
      ['lead-qualification-bot', 'Penyortir prospek: panas, hangat, dingin'],
      ['ai-email-auto-responder', 'Draf balasan email bahasa Indonesia'],
      ['autonomous-web-research', 'Pencari lowongan yang cocok dengan keahlian'],
    ],
  },
  {
    group: 'Data, memakai data contoh',
    items: [
      ['b2b-customer-segmentation', 'Pengelompokan pelanggan B2B'],
      ['website-traffic-forecast', 'Prakiraan kunjungan situs'],
      ['indonesia-data-jobs-analysis', 'Analisis lowongan kerja data'],
      ['rkari-review-sentiment', 'Sentimen ulasan pelanggan'],
      ['rope-access-competitor-scraper', 'Perbandingan harga pesaing'],
      ['jakarta-water-quality-analysis', 'Analisis kualitas air'],
      ['smart-water-iot-dashboard', 'Dasbor sensor air, simulasi'],
    ],
  },
  {
    group: 'Bisnis dan kampus',
    items: [
      ['google-ads-roi-calculator', 'Kalkulator ROI Google Ads'],
      ['ad-copy-generator', 'Teks iklan AIDA, PAS, dan 4U'],
      ['personal-finance-tracker', 'Pencatat keuangan pribadi'],
      ['pmb-universitas-budi-luhur', 'Penerimaan mahasiswa baru, proyek kuliah'],
    ],
  },
]

const linkClass =
  'inline-flex items-center gap-1 text-[16px] font-semibold text-ava-blue underline-offset-4 hover:underline'

function OutLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
    </a>
  )
}

const featuredTitle =
  'text-balance font-display text-[44px] font-extrabold leading-[0.9] tracking-[-0.03em] sm:text-[56px]'

export default function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-ava-border py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Project pilihan</h2>
        <p className="section-intro">
          Satu sistem dari pekerjaan saya di PT WBS, dan beberapa proyek
          belajar.
        </p>

        <article className="mt-10 overflow-hidden rounded-2xl border border-ava-border bg-ava-card">
          <div className="grid lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <h3 className={featuredTitle}>ERP Distributor Alat Kesehatan</h3>
              <p className="mt-5 text-[17px] leading-7 text-ava-muted">
                Pekerjaan di PT WBS, bukan proyek AVA. Studi kasus sistem stok,
                penjualan, dan keuangan yang dipakai setiap hari.
              </p>
              <p className="mt-4 text-[15px] leading-6 text-ava-subtle">
                Laravel, Filament, MySQL
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <OutLink href={`${PORTFOLIO}/studi-kasus-wbs.html`}>
                  Baca studi kasus
                </OutLink>
                <OutLink href={`${GITHUB}/wbs-erp-case-study`}>
                  Detail teknis
                </OutLink>
              </div>
            </div>
            <ErpFlow />
          </div>
          <dl className="grid border-t border-ava-border sm:grid-cols-3">
            {ERP_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline gap-3 border-b border-ava-border px-6 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:last:border-r-0 lg:px-10"
              >
                <dt className="order-2 text-[16px] leading-6 text-ava-muted">
                  {fact.label}
                </dt>
                <dd className="font-system text-[52px] leading-none text-ava-blue">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="mt-6 grid overflow-hidden rounded-2xl border border-ava-border bg-ava-card lg:grid-cols-[7fr_5fr]">
          <div className="order-2 flex h-[288px] sm:h-[420px] items-start justify-center gap-4 overflow-hidden bg-[#0F6B66] px-6 pt-10 sm:gap-8 lg:order-1">
            {[
              ['beranda', 'Beranda PinjamKampus dengan daftar barang sewaan'],
              ['cek-kondisi', 'Layar cek kondisi barang yang disetujui dua pihak'],
            ].map(([file, alt], i) => (
              <img
                key={file}
                src={`/pinjamkampus-${file}.webp`}
                alt={alt}
                width={560}
                height={928}
                loading="lazy"
                className={`h-auto w-1/2 max-w-[260px] rounded-xl border border-ava-border shadow-sheet ${
                  i === 1 ? 'mt-12' : ''
                }`}
              />
            ))}
          </div>
          <div className="order-1 flex flex-col justify-center p-6 sm:p-8 lg:order-2 lg:p-10">
            <h3 className={featuredTitle}>PinjamKampus</h3>
            <p className="mt-5 text-[17px] leading-7 text-ava-muted">
              Aplikasi sewa barang untuk mahasiswa satu kampus. Proyek kuliah
              UI/UX bersama tim lima orang, dari riset dan wireframe sampai
              aplikasi yang tayang.
            </p>
            <div className="mt-6">
              <OutLink href="https://pinjam-kampus.vercel.app">
                Buka aplikasi
              </OutLink>
            </div>
          </div>
        </article>

        <article className="mt-6 grid overflow-hidden rounded-2xl border border-ava-border bg-ava-card lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <h3 className={featuredTitle}>Pemeriksa APD dari Foto</h3>
            <p className="mt-5 text-[17px] leading-7 text-ava-muted">
              Prototipe untuk membantu pengawas proyek menemukan pekerja yang
              alat pelindungnya perlu dicek. AI menandai foto, pengawas
              mengoreksi, lalu laporannya bisa diunduh. Proyek kuliah, tim dua
              orang.
            </p>
            <p className="mt-4 text-[15px] leading-6 text-ava-subtle">
              Python, Streamlit, YOLO26n
            </p>
            <div className="mt-6">
              <OutLink href="https://youtu.be/xwQHMrYwb60">Tonton demo</OutLink>
            </div>
          </div>
          <img
            src="/pemeriksa-apd.webp"
            alt="Ilustrasi lima pekerja, satu yang tidak memakai helm diberi tanda cek dulu"
            width={1440}
            height={810}
            loading="lazy"
            className="h-[288px] w-full object-cover object-[68%_50%] sm:h-[420px] lg:h-full"
          />
        </article>

        <div className="mt-6 grid gap-4 md:grid-cols-6 md:gap-6">
          {PROJECTS.map((p, i) => (
            <article
              key={p.name}
              className={`flex flex-col overflow-hidden rounded-2xl border border-ava-border bg-ava-card md:col-span-3 ${
                i > 1 ? 'lg:col-span-2' : ''
              } ${i === 4 ? 'md:col-span-6' : ''}`}
            >
              <div className="hidden md:block">
                <ProjectPreview kind={p.preview} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] font-semibold leading-7">{p.name}</h3>
                <p className="mb-auto mt-2 text-[16px] leading-7 text-ava-muted">
                  {p.desc}
                </p>
                <div className="mt-4 flex items-center justify-between gap-4 md:mt-6">
                  <span className="text-[15px] leading-6 text-ava-subtle">
                    {p.tech}
                  </span>
                  <OutLink href={`${GITHUB}/${p.repo}`}>Kode</OutLink>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 hidden text-[14px] leading-5 text-ava-subtle md:block">
          Isi pratinjau adalah contoh ilustrasi
        </p>

        <div className="mt-20">
          <details className="group border-y border-ava-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors duration-150 hover:text-ava-blue [&::-webkit-details-marker]:hidden">
              <div>
                <h3 className={featuredTitle}>Proyek belajar lainnya</h3>
                <span className="mt-3 block text-[16px] leading-6 text-ava-muted">
                  {MORE.reduce((n, g) => n + g.items.length, 0)} proyek AI, data,
                  bisnis, dan kampus
                </span>
              </div>
              <ChevronDown
                aria-hidden="true"
                size={24}
                strokeWidth={1.75}
                className="shrink-0 text-ava-blue transition-transform duration-150 group-open:rotate-180"
              />
            </summary>
            <div className="grid pb-10 pt-2 gap-10 lg:grid-cols-3 lg:gap-8">
              {MORE.map((g) => (
                <div key={g.group}>
                  <h4 className="font-hand text-[26px] leading-8 text-ava-blue">
                    {g.group}
                  </h4>
                  <ul className="mt-3 border-t border-ava-border">
                    {g.items.map(([repo, label]) => (
                      <li key={repo} className="border-b border-ava-border">
                        <a
                          href={`${GITHUB}/${repo}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-12 items-center justify-between gap-4 py-2 text-[16px] leading-6 transition-colors duration-150 hover:text-ava-blue"
                        >
                          {label}
                          <ArrowUpRight
                            aria-hidden="true"
                            size={16}
                            strokeWidth={1.75}
                            className="shrink-0 text-ava-subtle"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className="mt-8">
            <OutLink href={GITHUB}>Lihat semua project di GitHub</OutLink>
          </div>
        </div>
      </div>
    </section>
  )
}
