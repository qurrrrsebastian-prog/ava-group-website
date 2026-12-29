import NoteToSystem from '../components/NoteToSystem'

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[13fr_12fr] lg:pt-24"
    >
      <div>
        <p className="text-[17px] leading-6 text-ava-muted">Avatar Putra Sigit</p>

        <h1 className="mt-3 font-display text-[clamp(42px,13.4vw,88px)] font-extrabold leading-[0.9] tracking-[-0.035em] lg:text-[72px] xl:text-[94px]">
          <span className="whitespace-nowrap">
            Pahami{' '}
            <span className="inline-block font-hand text-[1.08em] font-normal leading-[0.7] tracking-normal text-ava-blue">
              orangnya,
            </span>{' '}
          </span>
          <span className="block">baru bangun </span>
          <span className="block font-system text-[1.02em] font-bold leading-[0.95] tracking-normal text-ava-blue">
            sistemnya.
          </span>
        </h1>

        <p className="mt-7 max-w-[540px] text-[17px] leading-7 text-ava-muted sm:text-[19px] sm:leading-8">
          AVA adalah studio pribadi Avatar Putra Sigit. Saya mulai dari
          mendengar orang yang mengalami masalahnya, lalu membangun sistemnya
          bersama Claude dan GPT.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#portfolio" className="btn-primary">
            Lihat Portfolio
          </a>
          <a href="#contact" className="btn-secondary">
            Hubungi Saya
          </a>
        </div>
      </div>

      <NoteToSystem />
    </section>
  )
}
