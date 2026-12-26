import Link from 'next/link'
import KontenCard from '../../components/KontenCard'
import GaleriKonten from './GaleriKonten'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

export default function DetailKonten({ item }) {
  const { type } = item
  const { label, judul } = KATEGORI[type]
  const list = KONTEN.filter((other) => other.type === type)
  const next = list.indexOf(item) + 1
  const others = [...list.slice(next), ...list.slice(0, next - 1)].slice(0, 3)

  return (
    <>
      <article className="wadah py-8 md:py-12">
        <Link href={`/${type}`} className="tautan inline-flex min-h-[44px] items-center">Kembali ke {judul}</Link>
        <h1 className="mt-4 max-w-3xl text-4xl md:text-5xl">{item.title}</h1>
        <p className="mt-3 max-w-2xl text-xl text-neutral-700">{item.subtitle}</p>

        <GaleriKonten title={item.title} images={item.images} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="max-w-[70ch]">
            <p className="whitespace-pre-line text-lg">{item.description}</p>
            <h2 className="mt-8 text-base">Sumber</h2>
            <ul className="flex flex-wrap gap-x-6">
              {item.sumber.map(({ nama, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer" className="tautan inline-flex min-h-[44px] items-center">{nama}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            {item.funfact && (
              <div className="rounded-lg bg-kunyit p-6 text-daun-900">
                <h2 className="text-xl">Tahukah kamu?</h2>
                <p className="mt-2">{item.funfact}</p>
              </div>
            )}
            {type === 'wisata' && (
              <div>
                <a
                  className="tombol w-full"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} Banyumas`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Cari lokasi di Google Maps
                </a>
                <p className="mt-3">Jam buka dan harga tiket belum kami catat. Tanyakan ke pengelola sebelum berangkat.</p>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="bg-sogan-50 py-14">
        <div className="wadah">
          <h2 className="text-3xl">{label} lainnya</h2>
          <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => <KontenCard key={other.id} item={other} />)}
          </div>
        </div>
      </section>
    </>
  )
}
