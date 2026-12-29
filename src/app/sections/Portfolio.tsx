'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ProjectPreview, { type PreviewKind } from '../components/ProjectPreview'

type Category = 'AI/ML' | 'Data' | 'Web'

interface Project {
  name: string
  category: Category
  desc: string
  tech: string[]
  repoUrl: string
  preview: PreviewKind
}

const GITHUB = 'https://github.com/qurrrrsebastian-prog'

const PROJECTS: Project[] = [
  {
    name: 'ERP Distributor Alat Kesehatan',
    category: 'Web',
    desc: 'Pekerjaan di PT WBS, bukan proyek AVA. Studi kasus sistem stok, penjualan, dan keuangan yang dipakai setiap hari.',
    tech: ['Laravel', 'Filament', 'MySQL'],
    repoUrl: `${GITHUB}/wbs-erp-case-study`,
    preview: 'erp',
  },
  {
    name: 'Enterprise RAG with RBAC',
    category: 'AI/ML',
    desc: 'Tanya jawab dokumen yang jawabannya mengikuti peran pengguna.',
    tech: ['Python', 'Groq'],
    repoUrl: `${GITHUB}/enterprise-rag-rbac`,
    preview: 'rag',
  },
  {
    name: 'Text-to-SQL Agent',
    category: 'AI/ML',
    desc: 'Pertanyaan bahasa sehari-hari diubah menjadi kueri SQL.',
    tech: ['LangChain', 'SQLite'],
    repoUrl: `${GITHUB}/text-to-sql-agent`,
    preview: 'sql',
  },
  {
    name: 'Multi-Agent Research',
    category: 'AI/ML',
    desc: 'Agen peneliti, penulis, dan editor yang bekerja berurutan.',
    tech: ['LangChain', 'Groq'],
    repoUrl: `${GITHUB}/multi-agent-research`,
    preview: 'agents',
  },
  {
    name: 'Registrasi Seminar',
    category: 'Web',
    desc: 'Proyek kuliah: pendaftaran, tiket QR, absensi, dan sertifikat.',
    tech: ['Laravel', 'MySQL'],
    repoUrl: `${GITHUB}/seminar-laravel`,
    preview: 'seminar',
  },
  {
    name: 'Jakarta Rental Dashboard',
    category: 'Data',
    desc: 'Dasbor analisis harga sewa dengan data contoh.',
    tech: ['Streamlit', 'Plotly'],
    repoUrl: `${GITHUB}/jakarta-rental-dashboard`,
    preview: 'rental',
  },
]

const FILTERS = ['Semua', 'AI/ML', 'Data', 'Web'] as const
type Filter = (typeof FILTERS)[number]

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('Semua')

  const filtered =
    filter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)

  const featured = filtered.find((p) => p.preview === 'erp')
  const rest = filtered.filter((p) => p !== featured)

  return (
    <section id="portfolio" className="border-t border-ava-border py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Project pilihan</h2>
        <p className="section-intro">
          Satu sistem dari pekerjaan saya di PT WBS, dan beberapa proyek
          belajar.
        </p>

        <div className="mt-8 flex flex-wrap gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`h-10 rounded-lg px-4 text-[15px] transition-colors duration-150 ${
                filter === f
                  ? 'bg-ava-text text-ava-card'
                  : 'text-ava-muted hover:bg-ava-raised hover:text-ava-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {featured && (
          <article className="mt-8 grid overflow-hidden rounded-2xl border border-ava-border bg-ava-card lg:grid-cols-[5fr_7fr]">
            <div className="order-2 flex flex-col justify-center p-6 sm:p-8 lg:order-1 lg:p-10">
              <h3 className="text-balance text-[24px] font-medium leading-8 sm:text-[32px] sm:leading-10">
                {featured.name}
              </h3>
              <p className="mt-4 text-[16px] leading-7 text-ava-muted">
                {featured.desc}
              </p>
              <ProjectMeta project={featured} />
            </div>
            <div className="order-1 lg:order-2">
              <ProjectPreview kind={featured.preview} />
            </div>
          </article>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-6">
          {rest.map((p, i) => (
            <article
              key={p.name}
              className={`flex flex-col overflow-hidden rounded-2xl border border-ava-border bg-ava-card ${
                filter === 'Semua' && i > 1
                  ? 'md:col-span-3 lg:col-span-2'
                  : 'md:col-span-3'
              }`}
            >
              <ProjectPreview kind={p.preview} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[18px] font-medium leading-6">{p.name}</h3>
                <p className="mb-auto mt-2 text-[15px] leading-6 text-ava-muted">
                  {p.desc}
                </p>
                <ProjectMeta project={p} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-5 text-ava-subtle">
            Isi pratinjau adalah contoh ilustrasi
          </p>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[16px] font-medium text-ava-blue underline-offset-4 hover:underline"
          >
            Lihat semua project di GitHub
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-4 text-[14px] leading-5">
      <span className="text-ava-subtle">{project.tech.join(', ')}</span>
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} di GitHub`}
        className="inline-flex shrink-0 items-center gap-1 font-medium text-ava-blue underline-offset-4 hover:underline"
      >
        GitHub
        <ArrowRight size={16} strokeWidth={1.5} />
      </a>
    </div>
  )
}
