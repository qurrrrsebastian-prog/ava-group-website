export default function CTABanner() {
  return (
    <section className="bg-ava-navy py-16 text-ava-card sm:py-20">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-[56px] font-extrabold leading-[0.88] tracking-[-0.03em] sm:text-[88px]">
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
