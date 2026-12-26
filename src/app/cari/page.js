import { Suspense } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HasilCari from './HasilCari'

export const metadata = { title: 'Cari' }

export default function CariPage() {
  return (
    <>
      <Navbar />
      <main id="isi" className="min-h-[60vh]">
        <h1 className="wadah pt-12 text-4xl md:text-5xl">Mau cari apa?</h1>
        <Suspense>
          <HasilCari />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
