export default function CTABanner() {
  return (
    <section className="bg-ava-navy py-16 text-ava-card sm:py-20">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.01em] sm:text-[48px] sm:tracking-[-0.02em]">
            Punya ide project?
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-7 text-ava-card/80 sm:text-[18px]">
            Ceritakan masalahnya dulu. Kita lihat apa yang perlu dibangun.
          </p>
        </div>
        <a
          href="#contact"
          className="btn shrink-0 bg-ava-card text-ava-navy hover:bg-ava-raised focus-visible:outline-ava-card"
        >
          Mulai Diskusi
        </a>
      </div>
    </section>
  )
}
