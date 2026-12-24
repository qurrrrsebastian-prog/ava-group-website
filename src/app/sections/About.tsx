'use client'

import ScrollReveal from '../components/ScrollReveal'
import Timeline, { type TimelineItem } from '../components/Timeline'

const MILESTONES: TimelineItem[] = [
  { date: 'Maret 2026', title: 'AVA.Group dimulai', dotColor: 'text-ava-blue' },
  {
    date: 'Juni 2026',
    title: 'Proyek belajar data dan AI',
    dotColor: 'text-ava-cyan',
  },
  {
    date: 'Juli 2026',
    title: 'ERP perusahaan distribusi mulai dipakai',
    dotColor: 'text-ava-success',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-ava-dark py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Tentang Saya
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Saya mengarahkan, AI mempercepat
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Mahasiswa Sistem Informasi di Jakarta yang membangun sistem untuk bisnis.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Story */}
          <ScrollReveal className="space-y-5 lg:col-span-3" delay={0.1}>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              AVA.Group dimulai pada Maret 2026 sebagai inisiatif mahasiswa. Sekarang
              saya menjalankannya sendiri.
            </p>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              Pekerjaan utama saya adalah ERP untuk distributor alat kesehatan. Tim
              gudang, sales, dan keuangan memakainya setiap hari.
            </p>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              Claude Code menulis sebagian besar kode, dan GPT menjadi pembanding.
              Bagian saya adalah memahami masalahnya, menetapkan aturan, dan
              memeriksa hasilnya.
            </p>
          </ScrollReveal>

          {/* Timeline */}
          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <Timeline items={MILESTONES} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
