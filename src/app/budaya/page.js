import KategoriPage from '../components/KategoriPage'
import { KATEGORI } from '@/lib/kategori'
import { metaHalaman } from '@/lib/seo'

export const metadata = metaHalaman({ judul: KATEGORI.budaya.judul, deskripsi: KATEGORI.budaya.deskripsi, alamat: '/budaya', foto: KATEGORI.budaya.foto })

export default function BudayaPage() {
  return <KategoriPage type="budaya" />
}
