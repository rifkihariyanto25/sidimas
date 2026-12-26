import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import DataTerstruktur from '../../components/DataTerstruktur'
import DetailKonten from './DetailKonten'
import { KATEGORI } from '@/lib/kategori'
import { KONTEN } from '@/lib/data-konten'
import { deskripsiPencarian } from '@/lib/konten'
import { SITUS, metaHalaman } from '@/lib/seo'

// Every page is built ahead of time. Any other address is a 404.
export const dynamicParams = false
export const generateStaticParams = () => KONTEN.map(({ type, id }) => ({ kategori: type, id }))

const find = ({ kategori, id }) => KONTEN.find((item) => item.type === kategori && item.id === id)

const alamat = ({ type, id }) => `/${type}/${id}`

// Judul, teks, dan foto untuk mesin pencari dan pratinjau tautan (WhatsApp).
export async function generateMetadata({ params }) {
  const item = find(await params)
  return metaHalaman({
    judul: item.title.includes('Banyumas') ? item.title : `${item.title}, ${KATEGORI[item.type].label.toLowerCase()} Banyumas`,
    deskripsi: deskripsiPencarian(item),
    alamat: alamat(item),
    foto: item.images[0]?.src || KATEGORI[item.type].foto,
    altFoto: item.images[0]?.alt,
    jenis: 'article',
  })
}

export default async function DetailPage({ params }) {
  const item = find(await params)
  const { label } = KATEGORI[item.type]
  const isi = {
    name: item.title,
    description: deskripsiPencarian(item),
    url: SITUS + alamat(item),
    image: item.images.map(({ src }) => SITUS + src),
    inLanguage: 'id',
  }

  return (
    <>
      <DataTerstruktur
        data={[
          item.type === 'wisata'
            ? { '@type': 'TouristAttraction', ...isi, address: { '@type': 'PostalAddress', addressLocality: 'Kabupaten Banyumas', addressRegion: 'Jawa Tengah', addressCountry: 'ID' } }
            : { '@type': 'Article', headline: item.title, ...isi, author: { '@type': 'Organization', name: 'SIDimas', url: SITUS }, citation: item.sumber.map(({ url }) => url) },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [['Beranda', '/'], [label, `/${item.type}`], [item.title, alamat(item)]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITUS + path })),
          },
        ]}
      />
      <Navbar />
      <main id="isi">
        <DetailKonten item={item} />
      </main>
      <Footer />
    </>
  )
}
