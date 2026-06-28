'use client'

import { ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

export default function Partners() {
  return (
    <section id="partners" className="bg-ava-navy py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Mitra Kami
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Dipercaya oleh Partner Kami
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Kolaborasi yang membuktikan kualitas kerja kami.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-12 max-w-[600px]" delay={0.1}>
          <div className="rounded-[20px] border border-white/5 bg-ava-card p-8 text-center sm:p-12">
            <img
              src="/logo-rkari.png"
              alt="PT. RKARI"
              className="mx-auto h-16 w-auto object-contain"
            />
            <h3 className="mt-6 text-[22px] font-semibold text-ava-text">
              PT. Ratu Karmel Rope Access Indonesia
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-ava-muted">
              AVA.Group bekerja sama dengan PT. RKARI sejak April 2026 untuk
              membangun sistem digital dan strategi marketing mereka.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-ava-blue/10 px-3 py-1 text-xs font-medium text-ava-blue">
                Website Development
              </span>
              <span className="rounded-full bg-ava-success/10 px-3 py-1 text-xs font-medium text-ava-success">
                Digital Marketing
              </span>
              <span className="rounded-full bg-ava-cyan/10 px-3 py-1 text-xs font-medium text-ava-cyan">
                Branding
              </span>
            </div>
            <a
              href="https://ratukarmel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-ava-blue transition-colors hover:text-ava-cyan"
            >
              Kunjungi Website
              <ArrowRight size={14} />
            </a>
          </div>
        </ScrollReveal>

        <p className="mt-6 text-center text-sm text-ava-subtle">
          Open for new partnerships — mari berkolaborasi!
        </p>
      </div>
    </section>
  )
}
