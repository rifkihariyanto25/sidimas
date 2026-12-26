import Link from 'next/link'
import Foto from './Foto'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

const LAYOUT = {
  wisata: { section: 'bg-white', photo: 'lg:col-span-7', text: 'lg:col-span-5' },
  kuliner: { section: 'bg-sogan-50', photo: 'lg:col-span-6 lg:order-last', text: 'lg:col-span-6' },
  budaya: { section: 'relative bg-daun-900', photo: 'lg:col-span-8', text: 'lg:col-span-4' },
}

// One category on the home page: its photo and first four entries.
export default function SorotanKategori({ type }) {
  const { judul, label, ringkas, foto, alt } = KATEGORI[type]
  const items = KONTEN.filter((item) => item.type === type).slice(0, 4)
  const layout = LAYOUT[type]
  const dark = type === 'budaya'

  return (
    <section className={`${layout.section} py-14 md:py-20`}>
      {dark && <div className="lumbon absolute inset-0 opacity-20" aria-hidden="true" />}
      <div className="wadah relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={layout.photo}>
          <Foto
            src={foto}
            sizes="(min-width: 1024px) 60vw, 100vw"
            alt={alt}
            className={`w-full rounded-lg ${dark ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
          />
        </div>
        <div className={layout.text}>
          <h2 className={`text-3xl md:text-4xl ${dark ? 'text-white' : ''}`}>{judul}</h2>
          <p className={`mt-3 text-lg ${dark ? 'text-daun-100' : ''}`}>{ringkas}</p>
          <ul className="mt-6">
            {items.map((item) => (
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
          <Link href={`/${type}`} className={`${dark ? 'tombol-kuning' : 'tombol'} mt-6`}>
            Lihat semua {label.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  )
}
