'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'

type Category = 'AI/ML' | 'Data' | 'Web' | 'Marketing'

interface Project {
  name: string
  category: Category
  desc: string
  tech: string[]
  demoUrl?: string
  repoUrl: string
}

const GITHUB = 'https://github.com/qurrrrsebastian-prog'

const PROJECTS: Project[] = [
  {
    name: 'Jakarta Rental Dashboard',
    category: 'Data',
    desc: 'Dashboard analisis harga sewa 800+ apartemen Jakarta.',
    tech: ['Streamlit', 'Pandas', 'Plotly'],
    demoUrl:
      'https://qurrrrsebastian-prog-jakarta-rental-dashboard-app.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'Google Ads ROI Calculator',
    category: 'Marketing',
    desc: 'Kalkulator ROI dengan 3 skenario & break-even analysis.',
    tech: ['Streamlit', 'Pandas'],
    repoUrl: GITHUB,
  },
  {
    name: 'B2B Customer Segmentation',
    category: 'AI/ML',
    desc: 'K-Means clustering untuk segmentasi klien B2B.',
    tech: ['Streamlit', 'scikit-learn'],
    repoUrl: GITHUB,
  },
  {
    name: 'RAG Document Q&A',
    category: 'AI/ML',
    desc: 'Enterprise document search dengan AI & source attribution.',
    tech: ['LangChain', 'ChromaDB', 'Groq'],
    demoUrl:
      'https://qurrrrsebastian-prog-rag-document-qa-app-mox4my.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'Multi-Agent Research',
    category: 'AI/ML',
    desc: '3-agent pipeline: Researcher → Writer → Editor.',
    tech: ['LangChain', 'Gemini'],
    demoUrl:
      'https://qurrrrsebastian-prog-multi-agent-research-app-2shdkz.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'Autonomous Job Research',
    category: 'AI/ML',
    desc: 'AI agent pencarian kerja multi-platform + skill matching.',
    tech: ['DuckDuckGo', 'LangChain'],
    demoUrl:
      'https://qurrrrsebastian-prog-autonomous-web-research-app-ocdfsh.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'AI Email Auto-Responder',
    category: 'AI/ML',
    desc: 'AI baca & balas email profesional dalam Bahasa Indonesia.',
    tech: ['Groq API', 'TextBlob'],
    demoUrl:
      'https://qurrrrsebastian-prog-ai-email-auto-responder-app-uvopvk.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'Smart Water IoT Dashboard',
    category: 'Data',
    desc: 'Real-time monitoring kualitas air dengan anomaly detection.',
    tech: ['Streamlit', 'SQLite'],
    demoUrl:
      'https://qurrrrsebastian-prog-smart-water-iot-dashboard-app-tzlyp0.streamlit.app',
    repoUrl: GITHUB,
  },
  {
    name: 'Enterprise RAG with RBAC',
    category: 'AI/ML',
    desc: 'RAG enterprise dengan Role-Based Access Control.',
    tech: ['LangChain', 'ChromaDB'],
    demoUrl:
      'https://qurrrrsebastian-prog-enterprise-rag-rbac-app-21foi1.streamlit.app',
    repoUrl: GITHUB,
  },
]

const FILTERS = ['Semua', 'AI/ML', 'Data', 'Web', 'Marketing'] as const
type Filter = (typeof FILTERS)[number]

const CATEGORY_GRADIENT: Record<Category, string> = {
  'AI/ML': 'from-blue-600 to-purple-600',
  Data: 'from-cyan-500 to-teal-500',
  Web: 'from-indigo-600 to-blue-500',
  Marketing: 'from-emerald-500 to-green-500',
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
            Portfolio Kami
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Project yang Sudah Kami Build
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            19 production-grade projects dengan live demo. Bukti execution kami.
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
                    href={p.demoUrl ?? p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-ava-blue transition-colors hover:text-ava-cyan"
                  >
                    {p.demoUrl ? 'Live Demo' : 'GitHub'}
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
            Lihat Semua 19+ Project di GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
