import Link from 'next/link'
import KontenCard from '../../components/KontenCard'
import Ikon from '../../components/Ikon'
import Gelombang from '../../components/Gelombang'
import GaleriKonten from './GaleriKonten'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

export default function DetailKonten({ item }) {
  const { type } = item
  const { label, pita, motif, warnaJudul, bingkai } = KATEGORI[type]
  const list = KONTEN.filter((other) => other.type === type)
  const next = list.indexOf(item) + 1
  const others = [...list.slice(next), ...list.slice(0, next - 1)].slice(0, 4)

  return (
    <>
      <article>
        <header className={`relative ${pita}`}>
          <div className={`${motif} absolute inset-0`} aria-hidden="true" />
          <div className="wadah relative grid gap-x-12 pb-12 md:grid-cols-[1.1fr_1fr] md:grid-rows-[auto_1fr] md:pb-24 md:pt-4">
            <Link href={`/${type}`} className="inline-flex min-h-[44px] items-center gap-1 justify-self-start font-bold hover:underline">
              <Ikon nama="kembali" className="h-5 w-5" />
              <span className="sr-only">Kembali ke </span>{label}
            </Link>
            <div className="mx-auto mt-1 w-full max-w-[13.5rem] md:row-span-2 md:mt-0 md:max-w-lg">
              <GaleriKonten title={item.title} images={item.images} bingkai={bingkai} />
            </div>
            <div className="mt-3 md:row-start-2 md:self-center">
              <h1 className={`break-words text-[15vw] leading-[0.88] md:text-[min(8.5vw,128px)] ${warnaJudul}`}>{item.title}</h1>
              <p className="mt-3 text-lg font-semibold md:mt-5 md:text-xl">{item.subtitle}</p>
              {type === 'wisata' && (
                <>
                  <a
                    className="tombol-utama mt-5 w-full gap-2 sm:w-auto"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} Banyumas`)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Ikon nama="peta" className="h-5 w-5" />
                    Cari lokasi di Google Maps
                  </a>
                  <p className="mt-2 max-w-md text-sm">Jam buka dan harga tiket belum kami catat. Tanyakan ke pengelola sebelum berangkat.</p>
                </>
              )}
            </div>
          </div>
          <Gelombang />
        </header>

        <div className="wadah grid gap-10 pb-14 pt-6 md:grid-cols-[1.4fr_1fr] md:items-start md:gap-16 md:pb-20 md:pt-12">
          <div>
            <p className="max-w-[65ch] whitespace-pre-line text-lg md:text-xl md:leading-relaxed">{item.description}</p>
            <h2 className="mt-8 text-2xl">Sumber</h2>
            <ul className="flex flex-wrap gap-x-6">
              {item.sumber.map(({ nama, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer" className="tautan inline-flex min-h-[44px] items-center">{nama}</a>
                </li>
              ))}
            </ul>
          </div>
          {item.funfact && (
            <div className="rounded-[2rem_2rem_2rem_0] bg-kunyit p-7 text-daun-900">
              <h2 className="text-4xl">Tahukah kamu?</h2>
              <p className="mt-3 text-lg">{item.funfact}</p>
            </div>
          )}
        </div>
      </article>

      <section className="border-t-4 border-daun-900 py-12 md:py-20">
        <div className="wadah">
          <h2 className="text-5xl md:text-7xl">{label} lainnya</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:gap-x-8 lg:grid-cols-4">
            {others.map((other) => <KontenCard key={other.id} item={other} />)}
          </div>
        </div>
      </section>
    </>
  )
}
