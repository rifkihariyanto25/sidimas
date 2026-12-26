'use client'

import Image from 'next/image'
import { useState } from 'react'
import KontenCard from './KontenCard'
import { KONTEN } from '@/lib/data-konten'
import { TITIK } from '@/lib/peta'

// Bulatan titik 28px di dalam tombol setinggi 44px. Angka ini menaruh pusat bulatan tepat di koordinatnya.
const GESER = { atas: ['items-end', '-30px'], bawah: ['items-start', '-14px'], tengah: ['items-center', '-50%'] }

// Peta Banyumas: memencet satu titik mengganti daftar tempat di sebelahnya (di bawahnya pada HP).
export default function PetaTitik() {
  const [aktif, setAktif] = useState(TITIK[0])
  const tempat = aktif.isi.map((id) => KONTEN.find((item) => item.id === id))

  return (
    <section className="bg-sogan-50 py-12 md:py-20" aria-labelledby="judul-peta">
      <div className="wadah grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div>
          <h2 id="judul-peta" className="text-3xl md:text-5xl">Jelajahi lewat peta</h2>
          <p className="mt-2 max-w-md md:mt-3 md:text-lg">Pencet salah satu titik untuk melihat tempat dan makanan khas di sekitarnya.</p>
          <div className="peta relative mt-6 md:mt-8">
            <Image src="/peta.webp" alt="Peta Kabupaten Banyumas" width={722} height={543} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
            {TITIK.map((titik, i) => {
              const dipilih = titik === aktif
              const [rata, naik] = GESER[titik.geser || 'tengah']
              return (
                <button
                  key={titik.nama}
                  type="button"
                  aria-pressed={dipilih}
                  onClick={() => setAktif(titik)}
                  style={{ '--urutan': i, left: `${titik.x}%`, top: `${titik.y}%`, transform: `translate(${titik.sisi === 'kiri' ? 'calc(-100% + 14px)' : '-14px'}, ${naik})` }}
                  className={`group absolute flex h-11 gap-1 ${rata} ${titik.sisi === 'kiri' ? 'flex-row-reverse' : ''} ${dipilih ? 'z-10' : ''}`}
                >
                  <span className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[3px] border-daun-900 transition ${dipilih ? 'riak bg-kunyit ring-4 ring-kunyit/50' : 'bg-white group-hover:bg-kunyit'}`}>
                    <span className="h-2 w-2 rounded-full bg-daun-900" />
                  </span>
                  <span className={`rounded-lg px-2 py-1 text-[13px] font-bold leading-5 transition md:text-[15px] ${dipilih ? 'bg-kunyit text-daun-900' : 'bg-daun-900 text-white'}`}>{titik.nama}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div>
          <h3 aria-live="polite" className="text-2xl md:text-3xl">
            {aktif.nama} <span className="text-base font-semibold text-neutral-700">{tempat.length} pilihan</span>
          </h3>
          <ul key={aktif.nama} className="mt-4 grid grid-cols-2 gap-x-3 gap-y-7 md:gap-6">
            {tempat.map((item, i) => (
              <li key={item.id} className={`muncul ${tempat.length === 1 ? 'col-span-2 lg:h-[480px]' : ''}`} style={{ animationDelay: `${i * 80}ms` }}>
                <KontenCard item={item} large={tempat.length === 1} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
