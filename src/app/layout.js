import './globals.css'

export const metadata = {
  metadataBase: new URL('https://sidimas-six.vercel.app'),
  title: { default: 'SIDimas: wisata, kuliner, dan budaya Banyumas', template: '%s | SIDimas' },
  description: 'Cari tempat wisata, kuliner khas, dan seni tradisi Kabupaten Banyumas di satu tempat.',
  icons: { icon: '/logo.png' },
  openGraph: { images: ['/tarilengger23.webp'], locale: 'id_ID', type: 'website' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
