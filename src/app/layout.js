import './globals.css'
import { SITUS, metaHalaman } from '@/lib/seo'

export const viewport = { themeColor: '#295b12' }

export const metadata = {
  ...metaHalaman({
    judul: 'SIDimas: wisata, kuliner, dan budaya Banyumas',
    deskripsi: 'Jelajahi Banyumas dari Baturraden sampai Kota Lama. Baca tempat wisata, kuliner khas seperti mendoan, serta tradisi lengger dan ebeg, lengkap dengan peta.',
    alamat: '/',
  }),
  metadataBase: new URL(SITUS),
  title: { default: 'SIDimas: wisata, kuliner, dan budaya Banyumas', template: '%s | SIDimas' },
  applicationName: 'SIDimas',
  icons: { icon: '/logo.png' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
