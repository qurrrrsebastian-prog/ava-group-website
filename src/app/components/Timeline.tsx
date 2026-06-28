'use client'

import { motion } from 'framer-motion'

export interface TimelineItem {
  date: string
  title: string
  /** Tailwind text color class for the dot, e.g. "text-ava-blue". */
  dotColor: string
}

const EASE = [0.16, 1, 0.3, 1] as const

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative pl-8">
      {/* vertical line */}
      <div className="absolute left-[5px] top-1 bottom-1 w-0.5 bg-ava-border" />
      <ul className="space-y-8">
        {items.map((item, i) => (
          <motion.li
            key={item.title}
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.12 }}
          >
            {/* dot */}
            <span
              className={`absolute -left-[31px] top-1 flex h-3 w-3 items-center justify-center`}
            >
              <span
                className={`h-3 w-3 rounded-full bg-current ${item.dotColor} ring-4 ring-ava-dark`}
              />
            </span>
            <p className="text-sm font-bold text-ava-text">{item.date}</p>
            <p className="mt-1 text-sm text-ava-muted">{item.title}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
