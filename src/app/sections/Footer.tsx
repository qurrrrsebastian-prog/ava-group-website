const PAGE_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
]

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/avatarputrasigit' },
  { label: 'GitHub', href: 'https://github.com/qurrrrsebastian-prog' },
  { label: 'Email', href: 'mailto:putraavaar@gmail.com' },
]

const linkClass =
  'text-ava-muted underline-offset-4 transition-colors duration-150 hover:text-ava-blue hover:underline'

export default function Footer() {
  return (
    <footer className="border-t border-ava-border pb-8 pt-16 text-[15px] leading-6">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <img
              src="/logo-ava.png"
              alt="AVA.Group"
              width={68}
              height={24}
              className="h-6 w-auto"
            />
            <p className="mt-4 text-ava-muted">Avatar Putra Sigit</p>
          </div>

          <div>
            <h2 className="text-ava-subtle">Halaman</h2>
            <ul className="mt-3 space-y-2">
              {PAGE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-ava-subtle">Terhubung</h2>
            <ul className="mt-3 space-y-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ava-border pt-6 text-[14px] leading-5 text-ava-subtle md:flex-row md:justify-between">
          <p>© 2026 Avatar Putra Sigit</p>
          <p>Jakarta, Indonesia</p>
          <p>Dibangun bersama Claude dan GPT</p>
        </div>
      </div>
    </footer>
  )
}
