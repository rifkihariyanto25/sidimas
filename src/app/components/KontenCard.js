import Link from 'next/link'
import Foto from './Foto'
import { KATEGORI } from '@/lib/kategori'

// `large` fills its grid cell and shows a wide photo. `dark` is for the green sections.
export default function KontenCard({ item, showType, large, dark }) {
  const photo = item.images[0]
  return (
    <article className="kartu group relative flex h-full flex-col">
      <Foto
        src={photo?.src}
        position={photo?.position}
        alt={photo?.alt || item.title}
        sizes={large ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
        className={`rounded-2xl ${large ? 'aspect-[16/10] lg:aspect-auto lg:flex-1' : 'aspect-square'}`}
        zoom
      />
      {showType && <p className="mt-3 text-sm font-semibold text-sogan">{KATEGORI[item.type].label}</p>}
      <h3 className={`break-words ${large ? 'text-xl md:text-2xl' : 'text-[17px] md:text-xl'} ${showType ? 'mt-0.5' : 'mt-3'} ${dark ? 'text-white' : ''}`}>
        <Link href={`/${item.type}/${item.id}`} className="after:absolute after:inset-0 group-hover:underline">
          {item.title}
        </Link>
      </h3>
      <p className={`mt-1 line-clamp-3 text-sm md:text-base ${dark ? 'text-daun-100' : 'text-neutral-700'}`}>{item.subtitle}</p>
    </article>
  )
}
