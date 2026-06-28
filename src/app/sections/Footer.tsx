'use client'

import { ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Kontak', href: '#contact' },
]

const SOCIALS = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/6285219662910',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/avatarputrasigit',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/qurrrrsebastian-prog',
    icon: Github,
  },
  { label: 'Email', href: 'mailto:putraavaar@gmail.com', icon: Mail },
]

export default function Footer() {
  return (
    <footer className="border-t border-ava-border bg-ava-navy pb-8 pt-16">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <img
              src="/logo-putih.png"
              alt="AVA.Group"
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm text-ava-muted">
              Student-led AI &amp; Technology Collective
            </p>
          </div>

          <div className="md:text-center">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ava-subtle">
              Quick Links
            </h4>
            <ul className="mt-4 flex flex-col gap-2 md:items-center">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ava-muted transition-colors hover:text-ava-blue"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ava-subtle">
              Connect
            </h4>
            <ul className="mt-4 flex flex-col gap-2 md:items-end">
              {SOCIALS.map((s) => {
                const Icon = s.icon
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ava-muted transition-colors hover:text-ava-blue"
                    >
                      <Icon size={15} />
                      {s.label}
                      <ExternalLink size={12} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-ava-border" />

        {/* Row 3 */}
        <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="text-[13px] text-ava-subtle">
            © 2026 AVA.Group. All rights reserved.
          </p>
          <p className="text-[13px] text-ava-subtle">
            Made with passion in Jakarta, Indonesia 🇮🇩
          </p>
          <p className="text-[13px] text-ava-blue">
            Built by students. Powered by AI.
          </p>
        </div>
      </div>
    </footer>
  )
}
