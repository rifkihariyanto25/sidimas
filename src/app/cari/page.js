import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DaftarKonten from '../components/DaftarKonten'
import { metaHalaman } from '@/lib/seo'

export const metadata = metaHalaman({
  judul: 'Cari wisata, kuliner, dan budaya Banyumas',
  deskripsi: 'Cari tempat wisata, makanan khas, dan seni tradisi Banyumas dalam satu kotak pencarian. Saring menurut kategori, lalu baca cerita dan sumbernya.',
  alamat: '/cari',
})

export default function CariPage() {
  return (
    <>
      <Navbar />
      <main id="isi" className="min-h-[60vh]">
        <DaftarKonten title="Mau cari apa?" intro="Wisata, kuliner, dan budaya Banyumas dalam satu pencarian." />
      </main>
      <Footer />
    </>
  )
}
