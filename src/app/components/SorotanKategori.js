import Link from 'next/link'
import KontenCard from './KontenCard'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

// Each category has its own rhythm: one large photo, an even row, and a strip to swipe.
const LAYOUT = {
  wisata: { section: 'bg-white', count: 5, list: 'grid grid-cols-2 gap-x-3 gap-y-7 md:gap-6 lg:grid-cols-4 lg:grid-rows-2', item: 'first:col-span-2 lg:first:row-span-2' },
  kuliner: { section: 'bg-sogan-50', count: 4, list: 'grid grid-cols-2 gap-x-3 gap-y-7 md:gap-6 lg:grid-cols-4', item: '' },
  budaya: { section: 'relative overflow-clip bg-daun-900', count: 6, list: '-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8', item: 'w-[62%] shrink-0 snap-start sm:w-64' },
}

export default function SorotanKategori({ type }) {
  const { judul, label, ringkas } = KATEGORI[type]
  const { section, count, list, item: itemClass } = LAYOUT[type]
  const dark = type === 'budaya'

  return (
    <section className={`${section} py-12 md:py-20`}>
      {dark && <div className="lumbon motif-gerak absolute inset-0 opacity-20" aria-hidden="true" />}
      <div className="wadah relative">
        <h2 className={`text-3xl md:text-5xl ${dark ? 'text-white' : ''}`}>{judul}</h2>
        <p className={`mt-2 max-w-lg md:mt-3 md:text-lg ${dark ? 'text-daun-100' : ''}`}>{ringkas}</p>
        <ul className={`mt-6 md:mt-8 ${list}`}>
          {/* Yang sudah punya foto tampil lebih dulu. */}
          {KONTEN.filter((item) => item.type === type).sort((a, b) => !a.images.length - !b.images.length).slice(0, count).map((item, i) => (
            <li key={item.id} className={itemClass}>
              <KontenCard item={item} dark={dark} large={type === 'wisata' && i === 0} />
            </li>
          ))}
        </ul>
        <Link href={`/${type}`} className={`${dark ? 'tombol-kuning' : 'tombol'} mt-7 w-full sm:w-auto`}>
          Lihat semua {label.toLowerCase()}
        </Link>
      </div>
    </section>
  )
}
