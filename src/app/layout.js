import localFont from 'next/font/local'
import './globals.css'

// Bricolage Grotesque (SIL OFL, lihat fonts/OFL.txt), dipotong ke satu gaya untuk judul.
const judul = localFont({ src: './fonts/bricolage-judul.woff2', weight: '800', variable: '--font-judul' })

export const metadata = {
  metadataBase: new URL('https://sidimas-six.vercel.app'),
  title: { default: 'SIDimas: wisata, kuliner, dan budaya Banyumas', template: '%s | SIDimas' },
  description: 'Cari tempat wisata, kuliner khas, dan seni tradisi Kabupaten Banyumas di satu tempat.',
  openGraph: { images: ['/tarilengger23.webp'], locale: 'id_ID', type: 'website' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={judul.variable}>
      <body>{children}</body>
    </html>
  )
}
