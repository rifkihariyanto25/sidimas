'use client'

import { useSearchParams } from 'next/navigation'
import DaftarKonten from '../components/DaftarKonten'
import { TYPES } from '@/lib/kategori'

export default function HasilCari() {
  const query = useSearchParams().get('q') || ''
  return <DaftarKonten key={query} types={TYPES.join(',')} initialQuery={query} />
}
