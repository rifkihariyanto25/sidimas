import Link from 'next/link'
import Foto from './Foto'
import { KATEGORI } from '@/lib/kategori'

// Bentuk foto mengikuti kategori. `pita` memberi alas warna di bawah teks, supaya terbaca di atas sungai.
export default function KontenCard({ item, showType, pita = '' }) {
  const photo = item.images[0]
  return (
    <article className="group relative">
      <Foto
        src={photo?.src}
        position={photo?.position}
        alt={photo?.alt || item.title}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className={`${KATEGORI[item.type].bingkai} ${pita ? 'border-[5px] border-sogan-50 md:border-8' : ''}`}
        zoom
      />
      <div className={`relative w-fit ${pita ? `-ml-2.5 -mt-3 rounded-xl px-2.5 py-2 ${pita}` : 'mt-3'}`}>
        {showType && <p className="text-sm font-semibold text-sogan">{KATEGORI[item.type].label}</p>}
        <h3 className={`break-words text-[22px] md:text-3xl ${pita ? 'text-inherit' : ''}`}>
          <Link href={`/${item.type}/${item.id}`} className="after:absolute after:inset-0 group-hover:underline">
            {item.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm md:text-base">{item.subtitle}</p>
      </div>
    </article>
  )
}
