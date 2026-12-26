import KategoriPage from '../components/KategoriPage'
import Rekomendasi from '../components/Rekomendasi'
import { KATEGORI } from '@/lib/kategori'

export const metadata = { title: KATEGORI.wisata.judul, description: KATEGORI.wisata.ringkas }

const PLACES = [
  { name: 'Baturraden', text: 'Kawasan wisata alam di lereng Gunung Slamet dengan udara sejuk, curug, dan pemandian air panas.' },
  { name: 'Manggala Ranch', text: 'Peternakan di perbukitan dengan padang rumput hijau, cocok untuk piknik bersama keluarga.' },
  { name: 'Menara Teratai', text: 'Menara pandang di Purwokerto dengan puncak berbentuk bunga teratai. Kota terlihat dari atasnya.' },
  { name: 'Cafe Serayu', text: 'Tempat singgah untuk makan dan minum di sela perjalanan.' },
  { name: 'Kota Lama Banyumas', text: 'Bekas pusat pemerintahan kabupaten, dengan bangunan cagar budaya dan museum wayang.' },
]

export default function WisataPage() {
  return (
    <KategoriPage type="wisata">
      <Rekomendasi
        map
        title="Mulai dari lima tempat ini"
        intro="Banyumas punya air terjun, perbukitan hijau, wisata keluarga, dan kawasan bersejarah. Lima tempat ini memberi gambaran ragamnya."
        places={PLACES}
      />
    </KategoriPage>
  )
}
