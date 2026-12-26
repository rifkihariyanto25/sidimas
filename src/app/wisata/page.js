import KategoriPage from '../components/KategoriPage'
import PetaTitik from '../components/PetaTitik'
import Rekomendasi from '../components/Rekomendasi'
import { KATEGORI } from '@/lib/kategori'
import { metaHalaman } from '@/lib/seo'

export const metadata = metaHalaman({ judul: KATEGORI.wisata.judul, deskripsi: KATEGORI.wisata.deskripsi, alamat: '/wisata', foto: KATEGORI.wisata.foto })

const PLACES = [
  { name: 'Baturraden', id: 'baturraden', text: 'Kawasan wisata alam di lereng Gunung Slamet dengan udara sejuk, curug, dan pemandian air panas.' },
  // PERLU DIISI: pastikan namanya. Manggala Ranch ada di Cilongok, Menggala Ranch di Pekuncen.
  { name: 'Manggala Ranch', text: 'Peternakan di perbukitan dengan padang rumput hijau, cocok untuk piknik bersama keluarga.' },
  { name: 'Menara Teratai', id: 'menara-teratai', text: 'Menara pandang di Purwokerto dengan puncak berbentuk bunga teratai. Kota terlihat dari atasnya.' },
  // PERLU DIISI: satu fakta tentang Cafe Serayu di `text`, misalnya letaknya atau menu andalannya.
  { name: 'Cafe Serayu', text: '' },
  { name: 'Kota Lama Banyumas', id: 'kota-lama-banyumas', text: 'Bekas pusat pemerintahan kabupaten, dengan bangunan cagar budaya dan museum wayang.' },
]

export default function WisataPage() {
  return (
    <KategoriPage type="wisata">
      <PetaTitik />
      <Rekomendasi
        title="Mulai dari lima tempat ini"
        intro="Banyumas punya air terjun, perbukitan hijau, wisata keluarga, dan kawasan bersejarah. Lima tempat ini memberi gambaran ragamnya."
        places={PLACES}
      />
    </KategoriPage>
  )
}
