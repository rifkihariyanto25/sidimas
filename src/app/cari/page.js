import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DaftarKonten from '../components/DaftarKonten'

export const metadata = { title: 'Cari' }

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
