'use client'

import { Brain, Code, Palette, TrendingUp, type LucideIcon } from 'lucide-react'
import ScrollReveal, { RevealChild } from '../components/ScrollReveal'

interface Service {
  icon: LucideIcon
  title: string
  desc: string
  tags: string[]
}

const SERVICES: Service[] = [
  {
    icon: Code,
    title: 'Sistem Bisnis',
    desc: 'Stok, penjualan, dan keuangan dalam satu sistem, disusun dari cara kerja tim Anda.',
    tags: ['Laravel', 'Filament', 'MySQL'],
  },
  {
    icon: Palette,
    title: 'Website',
    desc: 'Profil perusahaan, landing page, dan aplikasi web.',
    tags: ['Next.js', 'Tailwind'],
  },
  {
    icon: Brain,
    title: 'Otomasi dengan AI',
    desc: 'Tanya jawab dokumen, pengolahan teks, dan tugas berulang.',
    tags: ['Claude', 'GPT', 'Python'],
  },
  {
    icon: TrendingUp,
    title: 'Pelacakan Lead',
    desc: 'Pencatatan prospek dari Google Ads lewat WhatsApp dan formulir.',
    tags: ['Google Ads', 'WhatsApp'],
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-ava-navy to-ava-dark py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Layanan
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Yang bisa saya bantu
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Dimulai dari masalahnya, bukan dari teknologinya.
          </p>
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <RevealChild key={s.title}>
                <div className="group h-full rounded-2xl border border-ava-border bg-ava-card p-7 transition-all hover:border-ava-blue/50 hover:shadow-card-hover sm:p-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ava-blue/10">
                    <Icon className="text-ava-blue" size={26} />
                  </div>
                  <h3 className="mt-6 text-[22px] font-semibold text-ava-text">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-ava-muted">
                    {s.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-ava-blue/10 px-3 py-1 text-xs font-medium text-ava-blue"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealChild>
            )
          })}
        </ScrollReveal>
      </div>
    </section>
  )
}
