'use client'

import { useState } from 'react'
import KontenCard from './KontenCard'
import { KONTEN } from '@/lib/data-konten'
import { searchItems } from '@/lib/konten'
import { KATEGORI } from '@/lib/kategori'

// Search box, optional category filter and the results. `types` is a comma separated string.
export default function DaftarKonten({ types, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState('')
  const options = types.split(',')

  const many = options.length > 1
  const name = many ? 'konten' : KATEGORI[types].label.toLowerCase()
  const shown = searchItems(KONTEN.filter((item) => (type ? item.type === type : options.includes(item.type))), query)

  return (
    <section className="wadah py-8 md:py-14" aria-labelledby="judul-daftar">
      <h2 id="judul-daftar" className="sr-only">Daftar {name}</h2>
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

      <p role="status" className="mt-4 text-neutral-700 md:mt-6">
        {shown.length > 0
          ? `${shown.length} ${name} ditemukan`
          : 'Tidak ada yang cocok. Coba kata yang lebih singkat atau hapus pencarian.'}
      </p>
      {shown.length === 0 && (
        <button type="button" className="tombol mt-4" onClick={() => { setQuery(''); setType('') }}>
          Hapus pencarian
        </button>
      )}

      <div className="mt-4 grid gap-x-6 md:mt-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => <KontenCard key={item.id} item={item} showType={many} />)}
      </div>
    </section>
  )
}
