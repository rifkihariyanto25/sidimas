import Link from 'next/link'
import KontenCard from '../../components/KontenCard'
import Ikon from '../../components/Ikon'
import GaleriKonten from './GaleriKonten'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

export default function DetailKonten({ item }) {
  const { type } = item
  const { label } = KATEGORI[type]
  const list = KONTEN.filter((other) => other.type === type)
  const next = list.indexOf(item) + 1
  const others = [...list.slice(next), ...list.slice(0, next - 1)].slice(0, 4)

  return (
    <>
      <article className="mx-auto w-full max-w-6xl md:grid md:grid-cols-[1.15fr_1fr] md:gap-12 md:px-8 md:py-10">
        <div className="relative">
          <div className="md:sticky md:top-28">
            <GaleriKonten title={item.title} images={item.images} />
          </div>
          <Link
            href={`/${type}`}
            className="absolute left-4 top-4 inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-white pl-2 pr-4 font-bold text-daun-900 hover:bg-daun-100"
          >
            <Ikon nama="kembali" className="h-5 w-5" />
            <span className="sr-only">Kembali ke </span>{label}
          </Link>
        </div>

        <div className="px-5 pb-12 pt-4 md:p-0">
          <h1 className="text-4xl md:text-5xl">{item.title}</h1>
          <p className="mt-2 text-lg font-semibold leading-snug text-sogan">{item.subtitle}</p>
          {type === 'wisata' && (
            <div className="mt-5">
              <a
                className="tombol w-full gap-2"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} Banyumas`)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Ikon nama="peta" className="h-5 w-5" />
                Cari lokasi di Google Maps
              </a>
              <p className="mt-2 text-sm text-neutral-700">Jam buka dan harga tiket belum kami catat. Tanyakan ke pengelola sebelum berangkat.</p>
            </div>
          )}
          <div className="mt-6 max-w-[65ch] space-y-5 text-[17px] leading-[1.75] md:text-lg md:leading-[1.75]">
            {item.description.split('\n\n').map((paragraf) => <p key={paragraf}>{paragraf}</p>)}
          </div>
          {item.funfact && (
            <div className="mt-7 rounded-2xl bg-kunyit p-6 text-daun-900">
              <h2 className="text-xl">Tahukah kamu?</h2>
              <p className="mt-2">{item.funfact}</p>
            </div>
          )}
          <h2 className="mt-8 text-lg">Sumber</h2>
          <ul className="flex flex-wrap gap-x-6">
            {item.sumber.map(({ nama, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer" className="tautan inline-flex min-h-[44px] items-center">{nama}</a>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <section className="bg-sogan-50 py-12 md:py-16">
        <div className="wadah">
          <h2 className="text-3xl">{label} lainnya</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 md:gap-6 lg:grid-cols-4">
            {others.map((other) => <KontenCard key={other.id} item={other} />)}
          </div>
        </div>
      </section>
    </>
  )
}
