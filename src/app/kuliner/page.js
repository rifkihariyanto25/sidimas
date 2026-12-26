import KategoriPage from '../components/KategoriPage'
import { KATEGORI } from '@/lib/kategori'
import { metaHalaman } from '@/lib/seo'

export const metadata = metaHalaman({ judul: KATEGORI.kuliner.judul, deskripsi: KATEGORI.kuliner.deskripsi, alamat: '/kuliner', foto: KATEGORI.kuliner.foto })

export default function KulinerPage() {
  return <KategoriPage type="kuliner" />
}
