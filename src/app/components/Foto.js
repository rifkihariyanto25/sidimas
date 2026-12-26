'use client'

import { useState } from 'react'

// A photo that falls back to the batik motif when the address is empty or broken.
export default function Foto({ src, alt, className = '' }) {
  const [broken, setBroken] = useState(null)
  if (!src || broken === src) {
    return <div role="img" aria-label={`${alt} (foto belum tersedia)`} className={`lumbon bg-daun-700 ${className}`} />
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBroken(src)}
      className={`bg-daun-100 object-cover ${className}`}
    />
  )
}
