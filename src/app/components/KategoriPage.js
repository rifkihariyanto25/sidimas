import Navbar from './Navbar'
import Footer from './Footer'
import DaftarKonten from './DaftarKonten'
import DataTerstruktur from './DataTerstruktur'
import { KATEGORI } from '@/lib/kategori'
import { KONTEN } from '@/lib/data-konten'
import { SITUS } from '@/lib/seo'

export default function KategoriPage({ type, children }) {
  return (
    <>
      <DataTerstruktur
        data={[{
          '@type': 'ItemList',
          name: KATEGORI[type].judul,
          itemListElement: KONTEN.filter((item) => item.type === type).map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title, url: `${SITUS}/${type}/${item.id}` })),
        }]}
      />
      <Navbar />
      <main id="isi">
        <DaftarKonten type={type} title={KATEGORI[type].judul} intro={KATEGORI[type].ringkas} />
        {children}
      </main>
      <Footer />
    </>
  )
}
