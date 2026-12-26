'use client'

import { useState } from 'react'
import Foto from '../../components/Foto'

export default function GaleriKonten({ title, images, bingkai }) {
  const [active, setActive] = useState(0)
  const photo = images[active]

  return (
    <>
      <Foto src={photo?.src} position={photo?.position} alt={photo?.alt || title} className={`w-full border-8 border-sogan-50 md:border-[12px] ${bingkai}`} sizes="(min-width: 768px) 55vw, 100vw" />
      {photo?.kredit && (
        <a href={photo.tautan} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center text-sm underline underline-offset-4">
          Foto: {photo.kredit} (dipotong)
        </a>
      )}
      {images.length > 1 && (
        <div className="mt-1 flex flex-wrap gap-3" role="group" aria-label="Pilih foto">
          {images.map(({ src }, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Tampilkan foto ${i + 1}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`h-14 w-[72px] overflow-hidden rounded-xl border-4 md:h-20 md:w-28 ${active === i ? 'border-selendang' : 'border-sogan-50 hover:border-kunyit'}`}
            >
              <Foto src={src} alt="" className="h-full w-full" sizes="112px" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
