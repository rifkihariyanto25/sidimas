import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import DetailKonten from './DetailKonten'
import { KATEGORI, TYPES } from '@/lib/kategori'

export async function generateMetadata({ params }) {
  const { kategori } = await params
  return { title: TYPES.includes(kategori) ? KATEGORI[kategori].judul : undefined }
}

export default async function DetailPage({ params }) {
  const { kategori, id } = await params
  if (!TYPES.includes(kategori)) notFound()
  return (
    <>
      <Navbar />
      <main id="isi" className="min-h-[60vh]">
        <DetailKonten type={kategori} id={id} />
      </main>
      <Footer />
    </>
  )
}
