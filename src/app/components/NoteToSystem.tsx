'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Illustrative data only. "Sisa" is always "di rak" minus "dipesan".
const STOCK = [
  { name: 'Masker bedah', shelf: 120, ordered: 120 },
  { name: 'Sarung tangan M', shelf: 340, ordered: 90 },
  { name: 'Kasa steril', shelf: 85, ordered: 20 },
  { name: 'Termometer', shelf: 42, ordered: 6 },
]

/** A problem written in a notebook, joined by a pen line to the row that solves it. */
export default function NoteToSystem() {
  const boxRef = useRef<HTMLDivElement>(null)
  const fromRef = useRef<HTMLSpanElement>(null)
  const toRef = useRef<HTMLSpanElement>(null)
  const [path, setPath] = useState('')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const box = boxRef.current
    const from = fromRef.current
    const to = toRef.current
    if (!box || !from || !to) return

    const measure = () => {
      const b = box.getBoundingClientRect()
      const f = from.getBoundingClientRect()
      const t = to.getBoundingClientRect()
      const sx = f.right - b.left + 6
      const sy = f.top - b.top + f.height / 2
      const ex = t.right - b.left + 5
      const ey = t.top - b.top + t.height / 2
      setPath(
        `M${sx} ${sy} C${ex + 64} ${sy - 4} ${ex + 60} ${ey - 4} ${ex} ${ey}` +
          ` m9 -7 L${ex} ${ey} l10 5`
      )
    }

    measure()
    document.fonts.ready.then(measure)
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <figure>
      <div ref={boxRef} className="relative pr-8">
        <div className="mr-8 rounded-md border border-ava-border bg-ava-card px-5 pb-20 pt-4 shadow-sheet sm:mr-20 sm:px-8">
          <p className="text-[14px] leading-8 text-ava-subtle">
            Catatan, bagian gudang dan sales
          </p>
          <div className="ruled font-hand text-[23px] leading-8 text-ava-navy sm:text-[27px]">
            <p>Angka di buku beda dengan di rak.</p>
            <p>
              Sales baru tahu{' '}
              <span
                ref={fromRef}
                className="whitespace-nowrap underline decoration-ava-blue decoration-2 underline-offset-4"
              >
                barang kosong
              </span>
            </p>
            <p>setelah janji ke pembeli.</p>
          </div>
        </div>

        <div className="relative -mt-12 rounded-xl border border-ava-border bg-ava-card shadow-sheet sm:ml-12">
          <p className="border-b border-ava-border px-4 py-2 font-system text-[24px] leading-8 sm:px-5">
            Stok gudang
          </p>
          <table className="w-full text-[14px] tabular-nums sm:text-[15px]">
            <thead className="text-ava-subtle">
              <tr>
                <th className="py-2 pl-4 text-left font-normal sm:pl-5">Barang</th>
                <th className="py-2 text-right font-normal">Di rak</th>
                <th className="py-2 text-right font-normal">Dipesan</th>
                <th className="py-2 pr-5 text-right font-normal sm:pr-6">Sisa</th>
              </tr>
            </thead>
            <tbody>
              {STOCK.map((item, i) => (
                <tr key={item.name} className="h-11 border-t border-ava-border">
                  <td className="pl-4 sm:pl-5">{item.name}</td>
                  <td className="text-right text-ava-muted">{item.shelf}</td>
                  <td className="text-right text-ava-muted">{item.ordered}</td>
                  <td className="pr-5 text-right font-system text-[20px] sm:pr-6">
                    {i === 0 ? (
                      <span
                        ref={toRef}
                        className="-mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-ava-blue text-ava-blue"
                      >
                        {item.shelf - item.ordered}
                      </span>
                    ) : (
                      item.shelf - item.ordered
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {path && (
            <motion.path
              d={path}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </svg>
      </div>
      <figcaption className="mt-4 text-[14px] leading-5 text-ava-subtle sm:ml-12">
        Contoh ilustrasi, bukan data perusahaan
      </figcaption>
    </figure>
  )
}
