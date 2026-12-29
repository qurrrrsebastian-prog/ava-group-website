import { ArrowRight, Check, QrCode } from 'lucide-react'
import { Fragment } from 'react'

export type PreviewKind = 'rag' | 'sql' | 'agents' | 'seminar' | 'rental'

const frame =
  'flex h-48 flex-col justify-center border-b border-ava-border bg-ava-raised px-6 text-[15px] leading-5'

export function ErpFlow() {
  const steps = [
    { area: 'Penjualan', event: 'Pesanan masker bedah', value: '40 kotak' },
    { area: 'Stok', event: 'Jumlah di gudang berkurang', value: '120 → 80' },
    { area: 'Keuangan', event: 'Tagihan dibuat', value: 'Belum lunas' },
  ]
  return (
    <div className="flex h-full flex-col justify-center bg-ava-navy p-6 sm:p-8 lg:p-10">
      <p className="mb-2 text-[15px] leading-6 text-white">Contoh ilustrasi</p>
      <ol>
        {steps.map((s) => (
          <li
            key={s.area}
            className="group relative flex items-center gap-4 py-2 sm:gap-6"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-[7px] w-0.5 bg-[#8FB4FF] group-first:top-1/2 group-last:bottom-1/2"
            />
            <span
              aria-hidden="true"
              className="relative h-4 w-4 shrink-0 rounded-full border-2 border-[#8FB4FF] bg-ava-navy"
            />
            <div className="flex min-h-16 flex-1 items-center justify-between gap-4 rounded-lg border border-ava-border bg-ava-card px-4 py-3">
              <div>
                <p className="text-[14px] leading-5 text-ava-subtle">{s.area}</p>
                <p className="text-[15px] leading-5 sm:text-[16px]">{s.event}</p>
              </div>
              <p className="shrink-0 font-system text-[22px] leading-6 text-ava-blue">
                {s.value}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Rag() {
  return (
    <div className={frame}>
      <p className="font-medium">Berapa anggaran gaji tahun ini?</p>
      <dl className="mt-4 space-y-2">
        <div className="flex justify-between gap-4 rounded-md bg-ava-card px-3 py-2">
          <dt className="text-ava-subtle">Intern</dt>
          <dd>Dokumen tertutup</dd>
        </div>
        <div className="flex justify-between gap-4 rounded-md bg-ava-card px-3 py-2">
          <dt className="text-ava-subtle">Admin</dt>
          <dd className="text-ava-blue">Dijawab dari dokumen</dd>
        </div>
      </dl>
    </div>
  )
}

function Sql() {
  return (
    <div className={frame}>
      <p className="font-medium">Siapa lima klien terbesar?</p>
      <pre className="mt-4 overflow-hidden rounded-md bg-ava-card px-3 py-3 font-mono text-[14px] leading-5 text-ava-muted">
        {'SELECT company_name\nFROM clients\nORDER BY contract_value DESC LIMIT 5'}
      </pre>
    </div>
  )
}

function Agents() {
  const agents = [
    { role: 'Peneliti', output: 'Bahan' },
    { role: 'Penulis', output: 'Draf' },
    { role: 'Editor', output: 'Naskah' },
  ]
  return (
    <div className={frame}>
      <div className="flex items-center gap-1">
        {agents.map((a, i) => (
          <Fragment key={a.role}>
            {i > 0 && (
              <ArrowRight
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="shrink-0 text-ava-blue"
              />
            )}
            <div className="min-w-0 flex-1 rounded-md bg-ava-card px-3 py-3">
              <p>{a.role}</p>
              <p className="text-[14px] text-ava-subtle">{a.output}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

function Seminar() {
  return (
    <div className={frame}>
      <div className="flex items-center rounded-lg bg-ava-card">
        <div className="p-4">
          <QrCode aria-hidden="true" size={64} strokeWidth={1.5} />
        </div>
        <ul className="flex-1 space-y-1 border-l border-dashed border-ava-text/25 p-4">
          {['Terdaftar', 'Hadir', 'Sertifikat'].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-ava-blue"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Rental() {
  const areas = [
    { name: 'Selatan', width: '88%' },
    { name: 'Pusat', width: '76%' },
    { name: 'Barat', width: '54%' },
    { name: 'Timur', width: '42%' },
  ]
  return (
    <div className={frame}>
      <ul className="space-y-3">
        {areas.map((a, i) => (
          <li key={a.name} className="grid grid-cols-[56px_1fr] items-center gap-3">
            <span className="text-ava-muted">{a.name}</span>
            <span
              className={`h-2 rounded-sm ${i === 0 ? 'bg-ava-blue' : 'bg-ava-text/25'}`}
              style={{ width: a.width }}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Small illustrative preview of what each project does. */
export default function ProjectPreview({ kind }: { kind: PreviewKind }) {
  switch (kind) {
    case 'rag':
      return <Rag />
    case 'sql':
      return <Sql />
    case 'agents':
      return <Agents />
    case 'seminar':
      return <Seminar />
    case 'rental':
      return <Rental />
  }
}
