import Link from 'next/link'

// Editorial picks below the list. Places without a page here (no `id`) link to Google Maps.
export default function Rekomendasi({ title, intro, places }) {
  return (
    <section id="rekomendasi" className="bg-kunyit py-14 text-daun-900 md:py-24">
      <div className="wadah grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-5xl md:text-7xl">{title}</h2>
          <p className="mt-4">{intro}</p>
          <img src="/peta.webp" alt="Ilustrasi peta Kabupaten Banyumas" width="826" height="603" loading="lazy" className="mt-6 w-full max-w-md" />
        </div>
        <ul>
          {places.map((place) => (
            <li key={place.name} className="border-t-4 border-daun-900 py-5">
              <h3 className="text-3xl md:text-5xl">{place.name}</h3>
              {place.text && <p className="mt-1">{place.text}</p>}
              {place.id ? (
                <Link href={`/wisata/${place.id}`} className="tautan mt-1 inline-flex min-h-[44px] items-center">Baca tentang {place.name}</Link>
              ) : (
                <a
                  className="tautan mt-1 inline-flex min-h-[44px] items-center"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} Banyumas`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka {place.name} di Google Maps
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
