import Image from 'next/image'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SorotanKategori from './components/SorotanKategori'

const GALERI = [
  { src: '/kotalama.webp', w: 866, h: 649, caption: 'Kota Lama Banyumas', span: 'col-span-2 md:row-span-2' },
  { src: '/teratai.webp', w: 1920, h: 1079, caption: 'Menara Teratai, Purwokerto', span: 'col-span-2' },
  { src: '/manggala_ranch.webp', w: 700, h: 387, caption: 'Manggala Ranch', span: '' },
  { src: '/klenteng.webp', w: 1000, h: 562, caption: 'Gerbang kelenteng', span: '' },
  { src: '/Mendoan.webp', w: 1076, h: 713, caption: 'Mendoan dan sambal kecap', span: '' },
  { src: '/tari2345.webp', w: 615, h: 404, caption: 'Penari tradisional', span: '' },
  { src: '/tariannnnn.webp', w: 735, h: 490, caption: 'Lengger di panggung malam', span: 'col-span-2' },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="isi">
        <section className="relative isolate overflow-hidden bg-daun-900">
          <Image
            src="/tarilengger23.webp"
            alt="Penari lengger berselendang merah menari bersama penari lain"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-[60%_30%]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-daun-900 via-daun-900/80 to-daun-900/10 md:bg-gradient-to-r md:via-daun-900/75" />
          <div className="wadah flex min-h-[600px] flex-col justify-end py-12 md:min-h-[640px] md:justify-center">
            <h1 className="max-w-2xl text-4xl text-white md:text-6xl">
              Banyumas, dari lereng Slamet sampai tepian Serayu
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white">
              Cari tempat wisata, kuliner khas, dan seni tradisi Banyumas di satu tempat.
            </p>
            <form action="/cari" role="search" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <label htmlFor="q" className="sr-only">Cari wisata, kuliner, atau budaya</label>
              <input
                id="q"
                name="q"
                type="search"
                placeholder="Contoh: curug, mendoan, lengger"
                className="min-h-[52px] w-full rounded-lg bg-white px-4 text-neutral-900 placeholder:text-neutral-600"
              />
              <button type="submit" className="tombol-kuning min-h-[52px] shrink-0">Cari</button>
            </form>
          </div>
        </section>

        <SorotanKategori type="wisata" />
        <SorotanKategori type="kuliner" />
        <SorotanKategori type="budaya" />

        <section className="py-14 md:py-20">
          <div className="wadah">
            <h2 className="text-3xl md:text-4xl">Sudut-sudut Banyumas</h2>
            <div className="mt-8 grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
              {GALERI.map((photo) => (
                <figure key={photo.src} className={`relative overflow-hidden rounded-lg ${photo.span}`}>
                  <Image src={photo.src} alt="" width={photo.w} height={photo.h} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover" />
                  <figcaption className="absolute bottom-0 left-0 rounded-tr-lg bg-white px-3 py-1.5 text-sm font-semibold text-daun-900">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-kunyit">
          <div className="wadah grid items-end gap-6 pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
            <Image src="/Group-86.webp" alt="Maskot SIDimas berbaju lurik dan bercelana batik kawung" width={922} height={1130} sizes="300px" className="order-last mx-auto w-52 md:order-none md:w-72" />
            <div className="self-center pb-2 md:pb-10">
              <h2 className="text-3xl md:text-5xl">Ayo kunjungi dan jelajahi Banyumas</h2>
              <p className="mt-4 max-w-lg text-lg text-daun-900">
                Belum tahu mau mulai dari mana? Baca lima tempat pilihan kami, lengkap dengan tautan petanya.
              </p>
              <Link href="/wisata#rekomendasi" className="tombol mt-6">Lihat lima tempat</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
