'use client'

import { useState } from 'react'
import Foto from '../../components/Foto'

export default function GaleriKonten({ title, images }) {
  const [active, setActive] = useState(0)
  const photo = images[active]

  return (
    <>
      <Foto key={active} src={photo?.src} position={photo?.position} alt={photo?.alt || title} className="buka aspect-[3/2] w-full md:aspect-[4/5] md:max-h-[640px] md:rounded-2xl" sizes="(min-width: 768px) 55vw, 100vw" />
      {photo?.kredit && (
        <a href={photo.tautan} target="_blank" rel="noreferrer" className="tautan ml-5 inline-flex min-h-[44px] items-center text-sm md:ml-0">
          Foto: {photo.kredit} (dipotong)
        </a>
      )}
      {images.length > 1 && (
        <div className="mt-1 flex flex-wrap gap-3 px-5 md:px-0" role="group" aria-label="Pilih foto">
          {images.map(({ src }, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Tampilkan foto ${i + 1}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`h-14 w-[72px] overflow-hidden rounded-xl border-4 md:h-20 md:w-28 ${active === i ? 'border-daun-700' : 'border-transparent hover:border-daun-300'}`}
            >
              <Foto src={src} alt="" className="h-full w-full" sizes="112px" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
