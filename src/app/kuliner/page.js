import KategoriPage from '../components/KategoriPage'
import { KATEGORI } from '@/lib/kategori'

export const metadata = { title: KATEGORI.kuliner.judul, description: KATEGORI.kuliner.ringkas }

export default function KulinerPage() {
  return <KategoriPage type="kuliner" />
}
