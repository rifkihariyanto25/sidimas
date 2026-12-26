import Image from 'next/image'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Lanskap from './components/Lanskap'
import SorotanKategori from './components/SorotanKategori'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="isi">
        <section className="relative overflow-hidden bg-kunyit">
          <div className="kertas absolute inset-0" />
          <h1 className="relative pt-3 text-center text-[25vw] leading-[0.86] md:pt-0 md:text-[min(26vw,44svh)]">Banyumas</h1>
          <div className="-mt-[4vw] md:-mt-[min(9vw,15svh)]"><Lanskap /></div>
          <div className="relative -mt-px bg-daun-900 pb-5 text-white">
            <div className="wadah grid gap-4 pt-1 md:grid-cols-2 md:items-center md:gap-12">
              <p className="font-judul text-[28px] font-extrabold leading-none text-kunyit [text-wrap:balance] md:text-5xl">Dari lereng Slamet sampai tepian Serayu</p>
              <form action="/cari" role="search" className="flex gap-1.5 rounded-2xl bg-white p-1.5">
                <label htmlFor="q" className="sr-only">Cari wisata, kuliner, atau budaya</label>
                <input
                  id="q"
                  name="q"
                  type="search"
                  enterKeyHint="search"
                  placeholder="curug, mendoan, lengger"
                  className="min-h-[48px] w-full min-w-0 rounded-xl px-3 text-neutral-900 placeholder:text-neutral-600"
                />
                <button type="submit" className="tombol-utama shrink-0">Cari</button>
              </form>
            </div>
          </div>
        </section>

        <SorotanKategori type="wisata" />
        <SorotanKategori type="kuliner" />
        <SorotanKategori type="budaya" />

        <section className="relative">
          {/* Muara: sungai melebar menjadi halaman. */}
          <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -top-[59px] h-[60px] w-full fill-sogan-50">
            <path d="M0 10C30 10 42 7 46 0H54C58 7 70 10 100 10Z" />
          </svg>
          <div className="wadah grid gap-8 py-10 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14 md:py-20">
            <div>
              <h2 className="text-[13vw] leading-[0.9] md:text-[min(7.5vw,110px)]">Sampai di tepian Serayu</h2>
              <Image
                src="/konten/slamet-serayu.webp"
                alt="Seseorang memandang Sungai Serayu yang berkelok di antara bukit berkabut, dengan Gunung Slamet di kejauhan"
                width={1152}
                height={864}
                sizes="(min-width: 768px) 55vw, 100vw"
                className="mt-6 aspect-[4/3] w-full rounded-[2rem_2rem_2rem_40%] object-cover"
              />
              <a href="https://commons.wikimedia.org/wiki/File:Slamet_%26_Serayu_(Ketika_Gunung_dan_Sungai_Bersatu).jpg" target="_blank" rel="noreferrer" className="tautan inline-flex min-h-[44px] items-center text-sm">
                Foto: Tyo Satriany, CC BY-SA 4.0 (dipotong)
              </a>
            </div>
            <div className="grid grid-cols-[1fr_1.2fr] items-end gap-4 md:block">
              <Image src="/Group-86.webp" alt="Maskot SIDimas berbaju lurik dan bercelana batik kawung" width={922} height={1130} sizes="300px" className="w-full max-w-[18rem]" />
              <div className="pb-2 md:mt-6 md:pb-12">
                <p className="text-lg md:text-xl">Belum tahu mau mulai dari mana? Baca lima tempat pilihan kami.</p>
                <Link href="/wisata#rekomendasi" className="tombol mt-4 !px-4">Lihat lima tempat</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
