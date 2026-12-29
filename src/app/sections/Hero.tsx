import NoteToSystem from '../components/NoteToSystem'

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen max-w-[1280px] items-center gap-16 px-6 pb-16 pt-28 lg:grid-cols-[13fr_12fr] lg:pt-24"
    >
      <div>
        <p className="text-[16px] leading-6 text-ava-muted">Avatar Putra Sigit</p>

        <h1 className="mt-4 text-[36px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[48px] lg:text-[56px] lg:tracking-[-0.03em]">
          <span className="block">Pahami orangnya, </span>
          baru bangun{' '}
          <span className="text-ava-blue">sistemnya</span>.
        </h1>

        <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-ava-muted sm:text-[18px]">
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

        <p className="mt-8 text-[14px] leading-5 text-ava-subtle">
          Sistem bisnis, website, otomasi dengan AI
        </p>
      </div>

      <NoteToSystem />
    </section>
  )
}
