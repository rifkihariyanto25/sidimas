'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="wadah flex min-h-screen flex-col items-start justify-center py-20">
      <h1 className="text-4xl">Halaman gagal ditampilkan</h1>
      <p className="mt-4 text-lg">Ada kesalahan saat memuat halaman ini. Coba muat ulang.</p>
      <button type="button" onClick={reset} className="tombol mt-6">Muat ulang</button>
    </main>
  )
}
