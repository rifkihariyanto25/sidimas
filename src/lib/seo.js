export const SITUS = 'https://sidimas-six.vercel.app'

// Judul, deskripsi, alamat resmi, dan kartu pratinjau untuk satu halaman.
export const metaHalaman = ({ judul, deskripsi, alamat, foto = '/og-sidimas.jpg', altFoto = judul, jenis = 'website' }) => ({
  title: judul,
  description: deskripsi,
  alternates: { canonical: alamat },
  openGraph: { title: judul, description: deskripsi, url: alamat, siteName: 'SIDimas', locale: 'id_ID', type: jenis, images: [{ url: foto, alt: altFoto }] },
  twitter: { card: 'summary_large_image', title: judul, description: deskripsi, images: [foto] },
})
