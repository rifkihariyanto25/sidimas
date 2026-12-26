import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="isi" className="wadah min-h-[60vh] py-20">
        <h1 className="text-6xl md:text-8xl">Halaman tidak ditemukan</h1>
        <p className="mt-4 text-lg">Alamatnya mungkin salah ketik atau halamannya sudah dihapus.</p>
        <Link href="/cari" className="tombol mt-6">Cari konten</Link>
      </main>
      <Footer />
    </>
  )
}
