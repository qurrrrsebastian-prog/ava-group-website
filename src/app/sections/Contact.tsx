'use client'

import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const PROJECT_TYPES = [
  'Sistem Bisnis',
  'Website',
  'Otomasi AI',
  'Pelacakan Lead',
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
    label: 'Response Time',
    value: '1-2 hari kerja',
    href: undefined,
  },
]

export default function Contact() {
  const [toast, setToast] = useState(false)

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
    setToast(true)
    setTimeout(() => setToast(false), 4000)
  }

  return (
    <section id="contact" className="bg-ava-dark py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ava-cyan">
            Kontak
          </span>
          <h2 className="mt-3 text-[30px] font-bold leading-tight text-ava-text sm:text-[36px] lg:text-[40px]">
            Mari bicara
          </h2>
          <p className="mt-4 text-[16px] text-ava-muted sm:text-[18px]">
            Punya project atau ide? Ceritakan di sini.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ava-border bg-ava-card p-8 sm:p-10"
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
                <Field label="Tipe Project" htmlFor="type">
                  <select
                    id="type"
                    name="type"
                    defaultValue={PROJECT_TYPES[0]}
                    className={`${inputClass} appearance-none`}
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-ava-dark">
                        {t}
                      </option>
                    ))}
                  </select>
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

              <button
                type="submit"
                className="mt-6 h-[52px] w-full rounded-xl bg-ava-blue font-semibold text-white transition-all hover:bg-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              >
                Tulis Email
              </button>
            </form>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <div className="flex h-full flex-col justify-center gap-6">
              {CONTACT_INFO.map((info) => {
                const Icon = info.icon
                const content = (
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ava-blue/10">
                      <Icon className="text-ava-blue" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-ava-subtle">{info.label}</p>
                      <p className="text-[16px] text-ava-text">{info.value}</p>
                    </div>
                  </div>
                )
                return info.href ? (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-80"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={info.label}>{content}</div>
                )
              })}

            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 z-[9998] flex -translate-x-1/2 items-center gap-3 rounded-xl border border-ava-success/30 bg-ava-card px-5 py-4 shadow-card"
          >
            <CheckCircle2 className="text-ava-success" size={22} />
            <p className="text-sm text-ava-text">
              Aplikasi email Anda dibuka. Tekan kirim di sana.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const inputClass =
  'h-12 w-full rounded-xl border border-ava-border bg-ava-dark px-4 text-ava-text placeholder:text-ava-subtle transition-all focus:border-ava-cyan focus:outline-none focus:ring-2 focus:ring-ava-cyan/20'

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
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ava-subtle">
        {label}
      </span>
      {children}
    </label>
  )
}
