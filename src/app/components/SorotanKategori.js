import Link from 'next/link'
import KontenCard from './KontenCard'
import Sungai from './Sungai'
import { KONTEN } from '@/lib/data-konten'
import { KATEGORI } from '@/lib/kategori'

// Satu pita warna per kategori. Titik akhir sungai di satu pita sama dengan titik awal pita berikutnya.
const PITA = {
  wisata: {
    hp: [[86, 6], [87, 18], [10, 42], [86, 68], [18, 88], [16, 95], [16, 100]],
    desktop: [[88, 13], [60, 34], [28, 60], [50, 80], [14, 95], [14, 100]],
    tepi: null,
    daftar: 'lg:grid-cols-4',
    geser: 'even:mt-14 md:even:mt-24 md:odd:-mt-2',
  },
  kuliner: {
    hp: [[16, 0], [12, 21], [88, 46], [14, 76], [84, 95], [84, 100]],
    desktop: [[14, 0], [22, 26], [50, 52], [80, 72], [86, 95], [86, 100]],
    tepi: 'fill-kunyit',
    daftar: 'lg:grid-cols-3',
    geser: 'even:mt-14 last:odd:col-span-2 last:odd:mx-auto last:odd:w-3/5 lg:last:odd:col-span-1 lg:last:odd:w-full lg:even:mt-28 lg:first:mt-12',
  },
  budaya: {
    hp: [[84, 0], [88, 21], [12, 48], [88, 76], [50, 95], [50, 100]],
    desktop: [[86, 0], [70, 26], [24, 54], [74, 78], [50, 95], [50, 100]],
    tepi: 'fill-sogan',
    daftar: 'lg:grid-cols-4',
    geser: 'even:mt-14 lg:even:mt-0 lg:odd:mt-24',
  },
}

export default function SorotanKategori({ type }) {
  const { tempat, label, ringkas, pita, warnaJudul } = KATEGORI[type]
  const { hp, desktop, tepi, daftar, geser } = PITA[type]
  const kanan = type === 'kuliner'

  return (
    <section className={`relative ${pita}`}>
      {tepi && (
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -top-[27px] h-7 w-full md:-top-[39px] md:h-10">
          <path d="M0 24C160-8 300 0 480 18 700 40 860 34 1060 12 1220-4 1340 4 1440 22V40H0Z" className={tepi} />
        </svg>
      )}
      <div className="kertas absolute inset-0" />
      <div className={`absolute inset-x-0 bottom-0 ${tepi ? '-top-[27px] md:-top-[39px]' : 'top-0'}`}><Sungai hp={hp} desktop={desktop} /></div>
      <div className="wadah relative pb-16 pt-12 md:pb-28 md:pt-20">
        <div className={kanan ? 'ml-auto w-[68%] md:w-fit md:max-w-md' : 'max-w-[70%] md:max-w-[min(58%,42rem)]'}>
          <h2 className={`text-[16.5vw] leading-[0.88] md:text-[min(10vw,150px)] ${warnaJudul}`}>{tempat}</h2>
          <p className="mt-3 md:mt-5 md:text-xl">{ringkas}</p>
        </div>
        <ul className={`mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:mt-14 md:gap-x-10 md:gap-y-14 ${daftar}`}>
          {KONTEN.filter((item) => item.type === type && item.images.length).slice(0, 4).map((item) => (
            <li key={item.id} className={geser}>
              <KontenCard item={item} pita={pita} />
            </li>
          ))}
        </ul>
        <Link href={`/${type}`} className={`${kanan ? 'tombol' : 'tombol-kuning'} mt-9 md:mt-14`}>
          Lihat semua {label.toLowerCase()}
        </Link>
      </div>
    </section>
  )
}
