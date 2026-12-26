import KategoriPage from '../components/KategoriPage'
import { KATEGORI } from '@/lib/kategori'

export const metadata = { title: KATEGORI.budaya.judul, description: KATEGORI.budaya.ringkas }

export default function BudayaPage() {
  return <KategoriPage type="budaya" />
}
