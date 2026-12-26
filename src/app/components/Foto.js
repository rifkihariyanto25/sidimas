'use client'

import Image from 'next/image'
import { useState } from 'react'

// A photo sized for the screen. When that fails it tries the original file, then the batik motif.
export default function Foto({ src, alt, className = '', position = '', zoom, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }) {
  const [failed, setFailed] = useState({})
  const useOriginal = failed[src] >= 1

  if (!src || failed[src] >= 2) {
    return (
      <div role="img" aria-label={`${alt} (foto belum tersedia)`} className={`lumbon flex items-center justify-center overflow-hidden text-center bg-daun-700 p-3 ${className}`}>
        <span className="rounded-lg bg-daun-900 px-2.5 py-1 text-sm font-semibold text-white" aria-hidden="true">Foto belum tersedia</span>
      </div>
    )
  }
  return (
    <div className={`relative overflow-hidden bg-daun-100 ${className}`}>
      <Image
        key={`${src}-${useOriginal}`}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={useOriginal}
        onError={() => setFailed({ ...failed, [src]: useOriginal ? 2 : 1 })}
        className={`object-cover ${position} ${zoom ? 'transition-transform duration-300 group-hover:scale-105' : ''}`}
      />
    </div>
  )
}
