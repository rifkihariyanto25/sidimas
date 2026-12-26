import Navbar from './Navbar'
import Footer from './Footer'
import DaftarKonten from './DaftarKonten'
import { KATEGORI } from '@/lib/kategori'

export default function KategoriPage({ type, children }) {
  return (
    <>
      <Navbar />
      <main id="isi">
        <DaftarKonten type={type} title={KATEGORI[type].judul} intro={KATEGORI[type].ringkas} />
        {children}
      </main>
      <Footer />
    </>
  )
}
