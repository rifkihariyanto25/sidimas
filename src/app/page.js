import Image from 'next/image'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SorotanKategori from './components/SorotanKategori'
import DataTerstruktur from './components/DataTerstruktur'
import { SITUS } from '@/lib/seo'

export default function Home() {
  return (
    <>
      <DataTerstruktur data={[{ '@type': 'WebSite', name: 'SIDimas', alternateName: 'Sistem Informasi Digital Banyumas', url: SITUS, inLanguage: 'id' }]} />
      <Navbar />
      <main id="isi">
        <section className="aurora">
          <div className="wadah grid gap-7 py-8 md:grid-cols-2 md:items-center md:gap-12 md:py-16">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl">Banyumas, dari lereng Slamet sampai tepian Serayu</h1>
              <p className="mt-4 max-w-lg md:text-lg">
                Cari tempat wisata, kuliner khas, dan seni tradisi Banyumas di satu tempat.
              </p>
              <form action="/cari" role="search" className="mt-6 flex max-w-xl gap-1.5 rounded-2xl border-2 border-daun-700 bg-white p-1.5">
                <label htmlFor="q" className="sr-only">Cari wisata, kuliner, atau budaya</label>
                <input
                  id="q"
                  name="q"
                  type="search"
                  enterKeyHint="search"
                  placeholder="curug, mendoan, lengger"
                  className="min-h-[48px] w-full min-w-0 rounded-xl px-3 text-neutral-900 placeholder:text-neutral-600"
                />
                <button type="submit" className="tombol-kuning shrink-0">Cari</button>
              </form>
            </div>
            <div className="grid h-60 grid-cols-3 grid-rows-2 gap-2 md:h-[460px] md:gap-3">
              <div className="buka relative col-span-2 row-span-2 overflow-hidden rounded-2xl">
                <Image src="/tarilengger23.webp" alt="Penari lengger berselendang merah menari bersama penari lain" fill priority sizes="(min-width: 768px) 33vw, 66vw" className="object-cover object-[52%_30%]" />
              </div>
              <div className="buka relative overflow-hidden rounded-2xl" style={{ '--tunda': '120ms' }}>
                <Image src="/konten/baturraden.webp" alt="Air terjun di Lokawisata Baturraden" fill sizes="(min-width: 768px) 17vw, 33vw" className="object-cover object-right" />
              </div>
              <div className="buka relative overflow-hidden rounded-2xl" style={{ '--tunda': '240ms' }}>
                <Image src="/konten/mendoan.webp" alt="Mendoan dengan cabai rawit" fill sizes="(min-width: 768px) 17vw, 33vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <SorotanKategori type="wisata" />
        <SorotanKategori type="kuliner" />
        <SorotanKategori type="budaya" />

        <section className="overflow-clip bg-kunyit">
          <div className="wadah grid items-end gap-6 pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
            <Image src="/Group-86.webp" alt="Maskot SIDimas berbaju lurik dan bercelana batik kawung" width={922} height={1130} sizes="300px" className="maskot order-last mx-auto w-52 md:order-none md:w-72" />
            <div className="self-center pb-2 md:pb-10">
              <h2 className="text-3xl md:text-5xl">Ayo kunjungi dan jelajahi Banyumas</h2>
              <p className="mt-4 max-w-lg text-lg text-daun-900">
                Belum tahu mau mulai dari mana? Baca lima tempat pilihan kami.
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
