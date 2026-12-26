import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import DetailKonten from './DetailKonten'
import { KATEGORI } from '@/lib/kategori'
import { KONTEN } from '@/lib/data-konten'

// Every page is built ahead of time. Any other address is a 404.
export const dynamicParams = false
export const generateStaticParams = () => KONTEN.map(({ type, id }) => ({ kategori: type, id }))

const find = ({ kategori, id }) => KONTEN.find((item) => item.type === kategori && item.id === id)

// Title, text and photo for link previews (WhatsApp, search engines).
export async function generateMetadata({ params }) {
  const { type, title, subtitle, images } = find(await params)
  return {
    title,
    description: subtitle,
    openGraph: { title, description: subtitle, images: [images[0]?.src || KATEGORI[type].foto] },
  }
}

export default async function DetailPage({ params }) {
  return (
    <>
      <Navbar />
      <main id="isi">
        <DetailKonten item={find(await params)} />
      </main>
      <Footer />
    </>
  )
}
