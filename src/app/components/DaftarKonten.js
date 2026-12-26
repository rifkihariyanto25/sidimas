'use client'

import { useState } from 'react'
import KontenCard from './KontenCard'
import useKonten from '@/lib/useKonten'
import { searchItems } from '@/lib/konten'
import { KATEGORI } from '@/lib/kategori'

// Search box, optional category filter and the results. `types` is a comma separated string.
export default function DaftarKonten({ types, initialQuery = '' }) {
  const { items, status, reload } = useKonten(types)
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState('')
  const options = types.split(',')
  const many = options.length > 1
  const name = many ? 'konten' : KATEGORI[types].label.toLowerCase()
  const shown = searchItems(type ? items.filter((item) => item.type === type) : items, query)

  return (
    <section className="wadah py-10 md:py-14" aria-label={`Daftar ${name}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full max-w-lg">
          <label htmlFor="cari" className="block font-bold text-daun-900">
            Cari {many ? 'di semua kategori' : name}
          </label>
          <input
            id="cari"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={types === 'kuliner' ? 'Contoh: mendoan' : types === 'budaya' ? 'Contoh: lengger' : 'Contoh: curug'}
            className="mt-2 min-h-[48px] w-full rounded-lg border-2 border-daun-600 px-4 placeholder:text-neutral-500"
          />
        </div>
        {many && (
          <div role="group" aria-label="Saring kategori" className="flex flex-wrap gap-2">
            {['', ...options].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={type === value}
                onClick={() => setType(value)}
                className={`min-h-[44px] rounded-lg border-2 border-daun-700 px-4 font-semibold ${
                  type === value ? 'bg-daun-700 text-white' : 'text-daun-700 hover:bg-daun-50'
                }`}
              >
                {value ? KATEGORI[value].label : 'Semua'}
              </button>
            ))}
          </div>
        )}
      </div>

      <p role="status" className="mt-6 text-neutral-700">
        {status === 'loading' && `Memuat daftar ${name}...`}
        {status === 'error' && `Daftar ${name} gagal dimuat. Periksa koneksi internet, lalu coba lagi.`}
        {status === 'ready' && shown.length > 0 && `${shown.length} ${name} ditemukan`}
        {status === 'ready' && shown.length === 0 &&
          (items.length === 0
            ? `Belum ada ${name} yang ditambahkan.`
            : 'Tidak ada yang cocok. Coba kata yang lebih singkat atau hapus pencarian.')}
      </p>
      {status === 'error' && (
        <button type="button" className="tombol mt-4" onClick={reload}>
          Muat ulang daftar
        </button>
      )}
      {status === 'ready' && items.length > 0 && shown.length === 0 && (
        <button type="button" className="tombol mt-4" onClick={() => { setQuery(''); setType('') }}>
          Hapus pencarian
        </button>
      )}

      <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {status === 'loading' &&
          [1, 2, 3].map((n) => <div key={n} className="aspect-[4/3] rounded-lg bg-daun-100" aria-hidden="true" />)}
        {status === 'ready' && shown.map((item) => <KontenCard key={`${item.type}-${item.id}`} item={item} showType={many} />)}
      </div>
    </section>
  )
}
