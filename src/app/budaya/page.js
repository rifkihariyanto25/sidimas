import KategoriPage from '../components/KategoriPage'
import Rekomendasi from '../components/Rekomendasi'
import { KATEGORI } from '@/lib/kategori'

export const metadata = { title: KATEGORI.budaya.judul, description: KATEGORI.budaya.ringkas }

const TRADITIONS = [
  { name: 'Lengger Banyumasan', text: 'Tarian tradisional khas Banyumas yang memadukan gerakan anggun dengan iringan musik.' },
  { name: 'Calung Banyumasan', text: 'Alat musik bambu tradisional dengan nada khas Banyumas.' },
  { name: 'Begalan', text: 'Pertunjukan dalam adat pernikahan yang menyampaikan nasihat hidup.' },
  { name: 'Ebeg Banyumasan', text: 'Kesenian kuda lumping dengan tarian yang energik.' },
  { name: 'Wayang Kulit Gagrag Banyumasan', text: 'Pertunjukan wayang kulit dengan gaya khas Banyumas.' },
]

export default function BudayaPage() {
  return (
    <KategoriPage type="budaya">
      <Rekomendasi
        title="Lima tradisi untuk dikenali"
        intro="Seni pertunjukan Banyumas tumbuh bersama dialek ngapak dan kebiasaan gotong royong warganya. Kenali lima di antaranya sebelum menonton langsung."
        places={TRADITIONS}
      />
    </KategoriPage>
  )
}
