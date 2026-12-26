'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Ikon from './Ikon'
import Gelombang from './Gelombang'
import KontenCard from './KontenCard'
import { KONTEN } from '@/lib/data-konten'
import { searchItems, searchNear } from '@/lib/konten'
import { KATEGORI, TYPES } from '@/lib/kategori'

// Title, search box and results. Without `type` it covers every category and adds a filter.
export default function DaftarKonten(props) {
  // The full list is in the HTML; the search in the address is applied in the browser.
  return (
    <Suspense fallback={<Daftar {...props} />}>
      <DaftarDariAlamat {...props} />
    </Suspense>
  )
}

function DaftarDariAlamat(props) {
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [filter, setFilter] = useState(TYPES.includes(params.get('kategori')) ? params.get('kategori') : '')

  // Tapping the menu again opens the page without a search.
  useEffect(() => {
    if (params.size === 0) {
      setQuery('')
      setFilter('')
    }
  }, [params])

  // Kept in the address, so the back button and shared links return to the same results.
  function change(q, kategori) {
    setQuery(q)
    setFilter(kategori)
    const next = new URLSearchParams({ ...(q && { q }), ...(kategori && { kategori }) }).toString()
    window.history.replaceState(null, '', next ? `?${next}` : window.location.pathname)
  }

  return <Daftar {...props} query={query} filter={filter} change={change} />
}

function Daftar({ type, title, intro, query = '', filter = '', change = () => {} }) {
  const { pita, motif, warnaJudul } = KATEGORI[type] || { pita: 'bg-kunyit text-daun-900', motif: 'motif-kuliner', warnaJudul: '' }
  const name = type ? KATEGORI[type].label.toLowerCase() : 'konten'
  const pool = KONTEN.filter((item) => !(type || filter) || item.type === (type || filter))
  const exact = searchItems(pool, query)
  const shown = exact.length ? exact : searchNear(pool, query)

  return (
    <>
      <div className={`relative ${pita}`}>
        <div className={`${motif} absolute inset-0`} aria-hidden="true" />
        <div className="wadah relative grid gap-5 pb-10 pt-4 md:grid-cols-2 md:items-end md:gap-12 md:pb-20 md:pt-10">
          <div>
            <h1 className={`text-[14vw] leading-[0.9] md:text-[min(10vw,150px)] ${warnaJudul}`}>{title}</h1>
            <p className="mt-2 max-w-md md:mt-5 md:text-xl">{intro}</p>
          </div>
          <div>
            <label htmlFor="cari" className="block font-bold">Cari {type ? name : 'di semua kategori'}</label>
            <div className="relative mt-2">
              <Ikon nama="cari" className="pointer-events-none absolute left-4 top-3.5 h-6 w-6 text-daun-700" />
              <input
                id="cari"
                type="search"
                enterKeyHint="search"
                value={query}
                onChange={(e) => change(e.target.value, filter)}
                placeholder={`Contoh: ${{ kuliner: 'mendoan', budaya: 'lengger' }[type] || 'curug'}`}
                className="min-h-[52px] w-full rounded-xl border-2 border-daun-700 bg-white pl-12 pr-4 text-neutral-900 placeholder:text-neutral-600"
              />
            </div>
            {!type && (
              <div role="group" aria-label="Saring kategori" className="mt-3 grid grid-cols-4 gap-2">
                {['', ...TYPES].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filter === value}
                    onClick={() => change(query, value)}
                    className={`min-h-[44px] rounded-xl border-2 border-daun-700 text-[15px] font-bold transition active:scale-[0.96] ${
                      filter === value ? 'bg-daun-700 text-white' : 'bg-white text-daun-700 hover:bg-daun-100'
                    }`}
                  >
                    {value ? KATEGORI[value].label : 'Semua'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <Gelombang />
      </div>

      <section className="wadah py-6 md:py-10" aria-labelledby="judul-daftar">
        <h2 id="judul-daftar" className="sr-only">Daftar {name}</h2>
        <p role="status" className="text-neutral-700">
          {exact.length > 0
            ? `${exact.length} ${name}${query ? ' ditemukan' : ''}`
            : `Tidak ada yang cocok dengan "${query}".${shown.length ? ' Ini yang mendekati:' : ' Coba salah satu ini:'}`}
        </p>
        {shown.length === 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {pool.slice(0, 3).map((item) => (
              <button key={item.id} type="button" className="tombol-lembut" onClick={() => change(item.title, filter)}>{item.title}</button>
            ))}
            <button type="button" className="tombol" onClick={() => change('', '')}>Hapus pencarian</button>
          </div>
        )}
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-9 md:gap-x-8 md:gap-y-14 lg:grid-cols-4">
          {shown.map((item) => <KontenCard key={item.id} item={item} showType={!type} />)}
        </div>
      </section>
    </>
  )
}
