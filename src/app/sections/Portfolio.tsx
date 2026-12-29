'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'

type Category = 'AI/ML' | 'Data' | 'Web'

interface Project {
  name: string
  category: Category
  desc: string
  tech: string[]
  repoUrl: string
}

const GITHUB = 'https://github.com/qurrrrsebastian-prog'

const PROJECTS: Project[] = [
  {
    name: 'ERP Distributor Alat Kesehatan',
    category: 'Web',
    desc: 'Pekerjaan di PT WBS, bukan proyek AVA. Studi kasus sistem stok, penjualan, dan keuangan yang dipakai setiap hari.',
    tech: ['Laravel', 'Filament', 'MySQL'],
    repoUrl: `${GITHUB}/wbs-erp-case-study`,
  },
  {
    name: 'Enterprise RAG with RBAC',
    category: 'AI/ML',
    desc: 'Tanya jawab dokumen yang jawabannya mengikuti peran pengguna.',
    tech: ['Python', 'Groq'],
    repoUrl: `${GITHUB}/enterprise-rag-rbac`,
  },
  {
    name: 'Text-to-SQL Agent',
    category: 'AI/ML',
    desc: 'Pertanyaan bahasa sehari-hari diubah menjadi kueri SQL.',
    tech: ['LangChain', 'SQLite'],
    repoUrl: `${GITHUB}/text-to-sql-agent`,
  },
  {
    name: 'Multi-Agent Research',
    category: 'AI/ML',
    desc: 'Agen peneliti, penulis, dan editor yang bekerja berurutan.',
    tech: ['LangChain', 'Groq'],
    repoUrl: `${GITHUB}/multi-agent-research`,
  },
  {
    name: 'Registrasi Seminar',
    category: 'Web',
    desc: 'Proyek kuliah: pendaftaran, tiket QR, absensi, dan sertifikat.',
    tech: ['Laravel', 'MySQL'],
    repoUrl: `${GITHUB}/seminar-laravel`,
  },
  {
    name: 'Jakarta Rental Dashboard',
    category: 'Data',
    desc: 'Dasbor analisis harga sewa dengan data contoh.',
    tech: ['Streamlit', 'Plotly'],
    repoUrl: `${GITHUB}/jakarta-rental-dashboard`,
  },
]

const FILTERS = ['Semua', 'AI/ML', 'Data', 'Web'] as const
type Filter = (typeof FILTERS)[number]

const CATEGORY_GRADIENT: Record<Category, string> = {
  'AI/ML': 'from-blue-600 to-purple-600',
  Data: 'from-cyan-500 to-teal-500',
  Web: 'from-indigo-600 to-blue-500',
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('Semua')

  const filtered =
    filter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="portfolio" className="bg-ava-dark py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Portfolio
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Project pilihan
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Satu sistem dari pekerjaan saya di PT WBS, dan beberapa proyek
            belajar.
          </p>
        </ScrollReveal>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-ava-blue text-white'
                  : 'border border-ava-border bg-transparent text-ava-muted hover:border-ava-blue/50 hover:text-ava-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <motion.div
              key={p.name}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ava-border bg-ava-card transition-all hover:-translate-y-1 hover:border-ava-blue/40 hover:shadow-card-hover"
            >
              {/* Thumbnail */}
              <div className="relative h-40 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    CATEGORY_GRADIENT[p.category]
                  } transition-transform duration-500 group-hover:scale-105`}
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                  {p.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[18px] font-semibold text-ava-text">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ava-muted">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[11px] text-ava-subtle">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 pt-2">
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-ava-blue transition-colors hover:text-ava-cyan"
                  >
                    GitHub
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ava-border px-6 py-3 text-sm font-medium text-ava-text transition-all hover:border-ava-blue hover:text-ava-blue"
          >
            Lihat semua project di GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
