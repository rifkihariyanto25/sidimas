'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Foto from '../../components/Foto'
import KontenCard from '../../components/KontenCard'
import useKonten from '@/lib/useKonten'
import { KATEGORI } from '@/lib/kategori'

export default function DetailKonten({ type, id }) {
  const { items, status, reload } = useKonten(type)
  const [active, setActive] = useState(0)
  const { label, judul } = KATEGORI[type]
  const item = items.find((candidate) => String(candidate.id) === id)
  const others = items.filter((candidate) => candidate !== item).slice(0, 3)

  useEffect(() => {
    if (item) document.title = `${item.title} | SIDimas`
  }, [item])

  if (status === 'loading') {
    return (
      <div className="wadah py-8 md:py-12">
        <p role="status" className="sr-only">Memuat {label.toLowerCase()}...</p>
        <div aria-hidden="true">
          <div className="mt-[60px] h-10 w-3/4 max-w-3xl rounded-lg bg-daun-100 md:h-12" />
          <div className="mt-3 h-7 w-1/2 max-w-2xl rounded-lg bg-daun-100" />
          <div className="mt-8 aspect-[4/3] w-full rounded-lg bg-daun-100 md:aspect-[16/8]" />
          <div className="mt-10 h-48 max-w-[70ch] rounded-lg bg-daun-100" />
        </div>
      </div>
    )
  }

  if (!item) {
    const failed = status === 'error'
    return (
      <div className="wadah py-20" role="status">
        <h1 className="text-3xl">{failed ? 'Halaman ini belum bisa ditampilkan' : 'Konten ini tidak ditemukan'}</h1>
        <p className="mt-3 text-lg">
          {failed ? 'Server atau koneksi internet sedang bermasalah. Coba muat ulang beberapa saat lagi.' : 'Mungkin sudah dihapus, atau alamatnya salah ketik.'}
        </p>
        {failed
          ? <button type="button" className="tombol mt-6" onClick={reload}>Muat ulang halaman</button>
          : <Link href={`/${type}`} className="tombol mt-6">Lihat semua {label.toLowerCase()}</Link>}
      </div>
    )
  }

  return (
    <>
      <article className="wadah py-8 md:py-12">
        <Link href={`/${type}`} className="tautan inline-flex min-h-[44px] items-center">Kembali ke {judul}</Link>
        <h1 className="mt-4 max-w-3xl text-4xl md:text-5xl">{item.title}</h1>
        {item.subtitle && <p className="mt-3 max-w-2xl text-xl text-neutral-700">{item.subtitle}</p>}

        <Foto src={item.images[active]} alt={`${item.title}, foto ${active + 1}`} className="mt-8 aspect-[4/3] w-full rounded-lg md:aspect-[16/8]" sizes="(min-width: 1152px) 1088px, 100vw" />
        {item.images.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Pilih foto">
            {item.images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                aria-label={`Tampilkan foto ${i + 1}`}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`h-16 w-20 overflow-hidden rounded-lg border-4 md:h-20 md:w-28 ${active === i ? 'border-daun-700' : 'border-transparent hover:border-daun-300'}`}
              >
                <Foto src={src} alt="" className="h-full w-full" sizes="112px" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <p className="max-w-[70ch] whitespace-pre-line text-lg">{item.description || 'Deskripsi belum ditambahkan.'}</p>
          <div>
            {item.funfact && (
              <div className="rounded-lg bg-kunyit p-6 text-daun-900">
                <h2 className="text-xl">Tahukah kamu?</h2>
                <p className="mt-2">{item.funfact}</p>
              </div>
            )}
            {type === 'wisata' && (
              <a
                className="tombol mt-6 w-full"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} Banyumas`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Cari lokasi di Google Maps
              </a>
            )}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-sogan-50 py-14">
          <div className="wadah">
            <h2 className="text-3xl">{label} lainnya</h2>
            <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => <KontenCard key={other.id} item={other} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
