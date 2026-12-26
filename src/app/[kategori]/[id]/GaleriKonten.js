'use client'

import { useState } from 'react'
import Foto from '../../components/Foto'

export default function GaleriKonten({ title, images }) {
  const [active, setActive] = useState(0)
  const photo = images[active]

  return (
    <>
      <Foto src={photo?.src} position={photo?.position} alt={photo?.alt || title} className="mt-8 aspect-[4/3] w-full rounded-lg md:aspect-[16/8]" sizes="(min-width: 1152px) 1088px, 100vw" />
      {photo?.kredit && (
        <a href={photo.tautan} target="_blank" rel="noreferrer" className="tautan inline-flex min-h-[44px] items-center text-sm">
          Foto: {photo.kredit} (dipotong)
        </a>
      )}
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Pilih foto">
          {images.map(({ src }, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Tampilkan foto ${i + 1}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`h-16 w-20 overflow-hidden rounded-lg border-4 md:h-20 md:w-28 ${active === i ? 'border-daun-700' : 'border-transparent hover:border-daun-300'}`}
            >
              <Foto src={src} alt="" className="h-full w-full" sizes="112px" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
