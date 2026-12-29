'use client'

import { useState, type FormEvent } from 'react'
import {
  ChevronDown,
  Clock,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'

const PROJECT_TYPES = [
  'Sistem bisnis',
  'Website',
  'Otomasi AI',
  'Pelacakan lead',
  'Lainnya',
]

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: 'putraavaar@gmail.com',
    href: 'mailto:putraavaar@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/avatarputrasigit',
    href: 'https://linkedin.com/in/avatarputrasigit',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/qurrrrsebastian-prog',
    href: 'https://github.com/qurrrrsebastian-prog',
  },
  {
    icon: Clock,
    label: 'Waktu balas',
    value: '1-2 hari kerja',
    href: undefined,
  },
]

export default function Contact() {
  const [opened, setOpened] = useState(false)
  const [copyLabel, setCopyLabel] = useState('Salin alamat email')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('putraavaar@gmail.com')
      setCopyLabel('Alamat tersalin')
    } catch {
      setCopyLabel('Gagal, salin manual di atas')
    }
    setTimeout(() => setCopyLabel('Salin alamat email'), 2500)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const subject = `${data.get('type')} dari ${data.get('name')}`
    const body = [
      `Nama: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Perusahaan: ${data.get('company') || '-'}`,
      '',
      `${data.get('message')}`,
    ].join('\n')
    window.location.href = `mailto:putraavaar@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <p className="section-label">Kontak</p>
          <h2 className="section-title">Mari bicara</h2>
          <p className="section-intro">
            Punya project atau ide? Ceritakan di sini.
          </p>

          <dl className="mt-10 border-t border-ava-border">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-3 border-b border-ava-border py-3"
              >
                <Icon
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-ava-subtle"
                />
                <div className="min-w-0">
                  <dt className="text-[14px] leading-5 text-ava-subtle">
                    {label}
                  </dt>
                  <dd className="break-words text-[16px] leading-6">
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:text-ava-blue hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <button type="button" onClick={copyEmail} className="btn-secondary mt-6">
            <span aria-live="polite">
              {copyLabel}
            </span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-ava-border bg-ava-card p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Nama" htmlFor="name">
              <input
                id="name"
                name="name"
                required
                placeholder="Nama Anda"
                className={inputClass}
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="email@anda.com"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Perusahaan" htmlFor="company">
              <input
                id="company"
                name="company"
                placeholder="Nama perusahaan (opsional)"
                className={inputClass}
              />
            </Field>
            <Field label="Tipe project" htmlFor="type">
              <span className="relative block">
                <select
                  id="type"
                  name="type"
                  defaultValue={PROJECT_TYPES[0]}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute right-4 top-4 text-ava-subtle"
                />
              </span>
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Pesan" htmlFor="message">
              <textarea
                id="message"
                name="message"
                required
                placeholder="Ceritakan project atau ide Anda..."
                className={`${inputClass} h-32 resize-none py-3`}
              />
            </Field>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full">
            Tulis Email
          </button>
          <p
            role="status"
            className="text-[15px] leading-5 text-ava-muted [&:not(:empty)]:mt-3"
          >
            {opened && 'Aplikasi email Anda dibuka. Tekan kirim di sana. Kalau tidak terbuka, salin alamat emailnya.'}
          </p>
        </form>
      </div>
    </section>
  )
}

const inputClass =
  'h-12 w-full rounded-lg border border-ava-text/25 bg-white px-4 text-[16px] text-ava-text placeholder:text-ava-subtle transition-colors duration-150 hover:border-ava-text/40 focus:border-ava-blue'

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-[15px] leading-5">
        {label}
      </span>
      {children}
    </label>
  )
}
