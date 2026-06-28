'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const ThreeScene = dynamic(() => import('../components/ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-40 w-40 animate-pulse rounded-full bg-ava-cyan/10 blur-2xl" />
    </div>
  ),
})

const EASE = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  // Pause the 3D render loop whenever the hero is scrolled out of view to save
  // CPU/GPU and avoid lag elsewhere on the page (especially on mobile).
  const [sceneActive, setSceneActive] = useState(true)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setSceneActive(entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen overflow-hidden bg-hero-gradient"
    >
      {/* grid overlay */}
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-[0.5]" />
      {/* accent glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #06B6D4, transparent 70%)' }}
      />

      {/* 3D scene: full-bleed background on mobile/tablet, right half on desktop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.45] sm:opacity-[0.55] lg:left-1/2 lg:right-0 lg:opacity-100 lg:pointer-events-auto">
        <ThreeScene active={sceneActive} />
      </div>

      {/* readability scrim — below desktop only, keeps hero text legible over the scene */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ava-dark/70 via-ava-dark/40 to-ava-dark lg:hidden" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1280px] items-center px-6 pt-[72px]">
        {/* Text column */}
        <div className="w-full py-16 lg:w-1/2 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-2"
          >
            <span className="h-2 w-2 rounded-full bg-ava-cyan" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
              Student-Led Tech Collective
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[34px] font-extrabold leading-[1.1] text-ava-text sm:text-[48px] md:text-[56px] lg:text-[64px]"
          >
            Built by Students.
            <br />
            Powered by{' '}
            <span className="bg-gradient-to-r from-ava-blue to-ava-cyan bg-clip-text text-transparent">
              AI
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-ava-muted sm:text-[18px]"
          >
            AVA.Group adalah student-led tech collective yang membangun solusi
            AI, website, dan digital marketing untuk UMKM dan corporate
            Indonesia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#portfolio"
              className="rounded-full bg-ava-blue px-8 py-3.5 text-center font-semibold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
            >
              Lihat Portfolio
            </a>
            <a
              href="#contact"
              className="rounded-full border border-ava-border bg-transparent px-8 py-3.5 text-center font-semibold text-ava-text transition-all hover:border-ava-blue hover:text-ava-blue"
            >
              Hubungi Kami
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ava-subtle"
          >
            <span>✓ 19+ Projects Built</span>
            <span>·</span>
            <span>✓ 1 Enterprise Client</span>
            <span>·</span>
            <span>✓ Founded March 2026</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
