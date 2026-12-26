import Link from 'next/link'
import Foto from './Foto'
import { KATEGORI } from '@/lib/kategori'

export default function KontenCard({ item, showType }) {
  return (
    <article className="group relative">
      <div className="aspect-[4/3] overflow-hidden rounded-lg">
        <Foto
          src={item.images[0]?.src}
          position={item.images[0]?.position}
          alt={item.images[0]?.alt || item.title}
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {showType && <p className="mt-3 text-sm font-semibold text-sogan">{KATEGORI[item.type].label}</p>}
      <h3 className={`text-xl ${showType ? 'mt-1' : 'mt-3'}`}>
        <Link href={`/${item.type}/${item.id}`} className="after:absolute after:inset-0 group-hover:underline">
          {item.title}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-2 text-neutral-700">{item.subtitle || item.description}</p>
    </article>
  )
}
