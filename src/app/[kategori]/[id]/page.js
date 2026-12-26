import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import DetailKonten from './DetailKonten'
import { KATEGORI, TYPES } from '@/lib/kategori'
import { toItem } from '@/lib/konten'
import { supabase } from '@/lib/supabase'

// Title, text and photo for link previews (WhatsApp, search engines). Falls back to the category.
export async function generateMetadata({ params }) {
  const { kategori, id } = await params
  if (!TYPES.includes(kategori)) return {}

  const { data, error } = await supabase
    .from(`konten_${kategori}`)
    .select('*')
    .eq('id', id)
    .abortSignal(AbortSignal.timeout(3000))
    .maybeSingle()
  if (error) console.error(`konten_${kategori}:`, error.message)
  if (!data) return { title: KATEGORI[kategori].judul }

  const { title, subtitle, description, images } = toItem(data, kategori)
  const summary = (subtitle || description).slice(0, 155) || KATEGORI[kategori].ringkas
  return {
    title,
    description: summary,
    openGraph: { title, description: summary, images: [images[0] || KATEGORI[kategori].foto] },
  }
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
