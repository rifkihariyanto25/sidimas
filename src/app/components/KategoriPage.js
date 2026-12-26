import Navbar from './Navbar'
import Footer from './Footer'
import DaftarKonten from './DaftarKonten'
import { KATEGORI } from '@/lib/kategori'

export default function KategoriPage({ type, children }) {
  const { judul, ringkas, foto, alt } = KATEGORI[type]
  return (
    <>
      <Navbar />
      <main id="isi">
        <div className="bg-daun-900">
          <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
            <div className="relative flex flex-col justify-center px-5 py-6 md:px-8 md:py-20 lg:pl-[max(2rem,calc((min(100vw,1440px)-72rem)/2+2rem))]">
              <div className="lumbon absolute inset-0 opacity-20" aria-hidden="true" />
              <h1 className="relative text-4xl text-white md:text-5xl">{judul}</h1>
              <p className="relative mt-2 max-w-md md:mt-4 text-lg text-daun-100">{ringkas}</p>
            </div>
            <img
              src={foto}
              alt={alt}
              width="800"
              height="533"
              fetchPriority="high"
              className="order-first h-36 w-full object-cover md:order-none md:h-full md:max-h-[420px]"
            />
          </div>
        </div>
        <DaftarKonten types={type} />
        {children}
      </main>
      <Footer />
    </>
  )
}
