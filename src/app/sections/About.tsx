'use client'

import ScrollReveal from '../components/ScrollReveal'
import Timeline, { type TimelineItem } from '../components/Timeline'

const MILESTONES: TimelineItem[] = [
  { date: '15 Maret 2026', title: 'AVA.Group Founded', dotColor: 'text-ava-blue' },
  {
    date: '1 April 2026',
    title: 'Partnership dengan PT. RKARI',
    dotColor: 'text-ava-success',
  },
  {
    date: 'Juni 2026',
    title: '19 Production Projects Completed',
    dotColor: 'text-ava-cyan',
  },
  {
    date: '2026+',
    title: 'Expanding to More Clients',
    dotColor: 'text-ava-subtle',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-ava-dark py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Tentang Kami
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Empat Mahasiswa, Satu Visi
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Dari kampus menuju solusi nyata — membuktikan bahwa passion dan
            eksekusi mengalahkan batasan.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Story */}
          <ScrollReveal className="space-y-5 lg:col-span-3" delay={0.1}>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              AVA.Group lahir pada 15 Maret 2026 di Jakarta — empat mahasiswa
              dengan latar belakang berbeda menyatukan visi untuk membawa solusi
              teknologi dan AI ke dunia nyata.
            </p>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              Kami percaya bahwa teknologi tidak harus mahal atau sulit diakses.
              Setiap UMKM dan corporate berhak punya solusi digital yang
              professional, approachable, dan terjangkau.
            </p>
            <p className="text-[16px] leading-relaxed text-ava-muted">
              Dalam waktu kurang dari sebulan, AVA.Group sudah bermitra dengan
              PT. Ratu Karmel Rope Access Indonesia untuk membangun sistem
              digital dan strategi marketing mereka. Bukti bahwa passion dan
              execution beat experience.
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
