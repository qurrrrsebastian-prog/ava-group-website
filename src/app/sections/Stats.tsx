'use client'

import AnimatedCounter from '../components/AnimatedCounter'

interface Stat {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

const STATS: Stat[] = [
  { value: 19, suffix: '+', label: 'Projects Built' },
  { value: 4, label: 'Founders' },
  { value: 1, label: 'Enterprise Client' },
  { value: 3, prefix: '< ', suffix: ' Mo', label: 'Since Launch' },
]

export default function Stats() {
  return (
    <section className="border-y border-ava-border/50 bg-ava-navy py-10">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                i < STATS.length - 1
                  ? 'md:border-r md:border-ava-border/50'
                  : ''
              }`}
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="text-[36px] font-bold text-ava-text"
              />
              <span className="mt-2 text-sm font-medium uppercase tracking-wider text-ava-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
