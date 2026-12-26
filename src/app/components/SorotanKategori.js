'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Foto from './Foto'
import useKonten from '@/lib/useKonten'
import { supabase } from '@/lib/supabase'
import { KATEGORI } from '@/lib/kategori'

const LAYOUT = {
  wisata: { section: 'bg-white', photo: 'lg:col-span-7', text: 'lg:col-span-5' },
  kuliner: { section: 'bg-sogan-50', photo: 'lg:col-span-6 lg:order-last', text: 'lg:col-span-6' },
  budaya: { section: 'relative bg-daun-900', photo: 'lg:col-span-8', text: 'lg:col-span-4' },
}

// One category on the home page: photos chosen in the admin dashboard and the newest entries.
export default function SorotanKategori({ type }) {
  const { judul, label, ringkas, foto, alt } = KATEGORI[type]
  const { items, status } = useKonten(type)
  const [photos, setPhotos] = useState([])
  const [active, setActive] = useState(0)
  const layout = LAYOUT[type]
  const dark = type === 'budaya'

  useEffect(() => {
    supabase
      .from('konten')
      .select('id, gambar_url')
      .eq('kategori', type)
      .order('created_at', { ascending: false })
      .limit(4)
      .then(({ data, error }) => {
        if (error) console.error('konten:', error.message)
        else setPhotos(data.map((row) => row.gambar_url).filter(Boolean))
      })
  }, [type])

  return (
    <section className={`${layout.section} py-14 md:py-20`}>
      {dark && <div className="lumbon absolute inset-0 opacity-20" aria-hidden="true" />}
      <div className="wadah relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={layout.photo}>
          <Foto
            src={photos[active] || foto}
            sizes="(min-width: 1024px) 60vw, 100vw"
            alt={photos[active] ? `${judul}, foto ${active + 1}` : alt}
            className={`w-full rounded-lg ${dark ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
          />
          {photos.length > 1 && (
            <div className="mt-3 flex gap-3" role="group" aria-label={`Pilih foto ${label.toLowerCase()}`}>
              {photos.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  aria-label={`Tampilkan foto ${i + 1}`}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={`h-14 min-w-0 max-w-20 flex-1 overflow-hidden rounded-lg border-4 ${active === i ? (dark ? 'border-kunyit' : 'border-daun-700') : 'border-transparent hover:border-daun-300'}`}
                >
                  <Foto src={src} alt="" className="h-full w-full" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={layout.text}>
          <h2 className={`text-3xl md:text-4xl ${dark ? 'text-white' : ''}`}>{judul}</h2>
          <p className={`mt-3 text-lg ${dark ? 'text-daun-100' : ''}`}>{ringkas}</p>
          {items.length > 0 && (
            <ul className="mt-6">
              {items.slice(0, 4).map((item) => (
                <li key={item.id} className={`border-t ${dark ? 'border-white/20' : 'border-sogan-300'}`}>
                  <Link
                    href={`/${type}/${item.id}`}
                    className={`flex min-h-[52px] items-center py-2 text-lg font-bold hover:underline ${dark ? 'text-white' : 'text-daun-900'}`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {status === 'loading' && (
            <div className="mt-6" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => <div key={n} className={`h-[53px] border-t ${dark ? 'border-white/20' : 'border-sogan-300'}`} />)}
            </div>
          )}
          <Link href={`/${type}`} className={`${dark ? 'tombol-kuning' : 'tombol'} mt-6`}>
            Lihat semua {label.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  )
}
