'use client'

import { Github, Linkedin } from 'lucide-react'
import ScrollReveal, { RevealChild } from '../components/ScrollReveal'
import TiltCard from '../components/TiltCard'

interface Founder {
  initial: string
  name: string
  role: string
  bio: string
}

const FOUNDERS: Founder[] = [
  {
    initial: 'A',
    name: 'Avatar Putra Sigit',
    role: 'Founder & CEO',
    bio: 'Visioner dan strategis. Fokus pada business development, client relations, dan digital growth. Penggerak utama dari konsep ke eksekusi.',
  },
  {
    initial: 'S',
    name: 'Susanto Adi Nugroho',
    role: 'Founder & COO',
    bio: 'Operation mastermind. Memastikan setiap project delivered on time dan on quality. Jembatan antara ide dan realita.',
  },
  {
    initial: 'D',
    name: 'Adinda Defani Realita',
    role: 'Founder & CTO',
    bio: 'Tech architect dan AI specialist. Bertanggung jawab atas arsitektur teknologi, AI development, dan product R&D.',
  },
  {
    initial: 'F',
    name: 'Ferdinan Klase',
    role: 'Founder & CMO',
    bio: 'Growth hacker dan brand strategist. Fokus pada marketing, branding, dan client acquisition.',
  },
]

export default function Team() {
  return (
    <section
      id="team"
      className="bg-gradient-to-b from-ava-navy/20 to-ava-dark py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Tim Kami
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Meet the Founders
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Empat founder, empat keahlian, satu misi.
          </p>
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FOUNDERS.map((f) => (
            <RevealChild key={f.name}>
              <TiltCard className="glass h-full rounded-2xl border border-white/5 p-8 text-center transition-colors hover:border-ava-blue/30">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ava-card to-ava-border text-[28px] font-bold text-ava-text">
                  {f.initial}
                </div>
                <h3 className="mt-5 text-[20px] font-semibold text-ava-text">
                  {f.name}
                </h3>
                <p className="mt-1 text-sm text-ava-blue">{f.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-ava-muted">
                  {f.bio}
                </p>
                <div className="mt-5 flex justify-center gap-4">
                  <a
                    href="https://linkedin.com/in/avatarputrasigit"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn ${f.name}`}
                    className="text-ava-subtle transition-colors hover:text-ava-blue"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://github.com/qurrrrsebastian-prog"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub ${f.name}`}
                    className="text-ava-subtle transition-colors hover:text-ava-blue"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </TiltCard>
            </RevealChild>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
