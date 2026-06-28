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
    title: 'Web Development',
    desc: 'Landing page, company profile, admin dashboard, hingga web application — kami build dengan teknologi modern dan desain yang conversion-focused.',
    tags: ['Next.js', 'React', 'Tailwind', 'Streamlit'],
  },
  {
    icon: Brain,
    title: 'AI Solutions',
    desc: 'Chatbot, document Q&A, sentiment analysis, automation pipeline — AI yang practical, measurable, dan solve real problems.',
    tags: ['LangChain', 'ChromaDB', 'Groq API', 'scikit-learn'],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'Google Ads, Meta Ads, SEO, content strategy — data-driven marketing yang fokus pada ROI, bukan vanity metrics.',
    tags: ['Google Ads', 'Meta Ads', 'SEO', 'Analytics'],
  },
  {
    icon: Palette,
    title: 'Branding & Design',
    desc: 'Logo, visual identity, UI/UX design — brand yang consistent, memorable, dan resonate dengan target audience Anda.',
    tags: ['UI/UX', 'Visual Identity', 'Logo Design'],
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
            Layanan Kami
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Apa yang Kami Lakukan?
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Solusi teknologi end-to-end untuk bisnis Anda.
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
