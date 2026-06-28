'use client'

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-cta-gradient py-16 sm:py-20">
      {/* animated mesh orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-mesh absolute -left-20 top-0 h-72 w-72 rounded-full bg-ava-blue/20 blur-[100px]" />
        <div
          className="animate-mesh absolute right-0 top-10 h-80 w-80 rounded-full bg-ava-cyan/20 blur-[110px]"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="animate-mesh absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-500/15 blur-[90px]"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 text-center">
        <h2 className="text-[36px] font-bold text-ava-text sm:text-[48px]">
          Punya Ide Project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[18px] text-ava-muted">
          Mari wujudkan bersama AVA.Group. Konsultasi gratis untuk diskusi
          project Anda.
        </p>
        <a
          href="#contact"
          className="animate-glow-pulse mt-8 inline-block rounded-full bg-ava-blue px-10 py-4 text-lg font-semibold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_50px_rgba(59,130,246,0.4)]"
        >
          Mulai Diskusi
        </a>
      </div>
    </section>
  )
}
