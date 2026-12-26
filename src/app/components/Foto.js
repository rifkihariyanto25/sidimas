'use client'

import Image from 'next/image'
import { useState } from 'react'

// Only this project's storage goes through the image optimizer (see next.config.mjs).
const canOptimize = (src) => src.startsWith('/') || src.startsWith('https://cijfaqnzywjrbzqvgrnd.supabase.co/')

// A photo sized for the screen. When that fails it tries the original file, then the batik motif.
export default function Foto({ src, alt, className = '', sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }) {
  const [failed, setFailed] = useState({})
  const useOriginal = src && (!canOptimize(src) || failed[src] >= 1)

  if (!src || failed[src] >= 2) {
    return <div role="img" aria-label={`${alt} (foto belum tersedia)`} className={`lumbon bg-daun-700 ${className}`} />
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
        className="object-cover"
      />
    </div>
  )
}
