// Editorial picks below the list. With `map`, each place links to its location.
export default function Rekomendasi({ title, intro, places, map }) {
  return (
    <section id="rekomendasi" className="scroll-mt-20 bg-sogan-50 py-14 md:py-20">
      <div className={`wadah grid gap-10 ${map ? 'lg:grid-cols-[1fr_1.1fr] lg:items-start' : ''}`}>
        <div className={map ? 'lg:sticky lg:top-28' : 'max-w-2xl'}>
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <p className="mt-4">{intro}</p>
          {map && (
            <img src="/peta.webp" alt="Ilustrasi peta Kabupaten Banyumas" width="826" height="603" loading="lazy" className="mt-6 w-full max-w-md" />
          )}
        </div>
        <ul className={map ? '' : 'grid gap-x-12 md:grid-cols-2'}>
          {places.map((place) => (
            <li key={place.name} className="border-t-2 border-sogan-300 py-5">
              <h3 className="text-xl">{place.name}</h3>
              {place.text && <p className="mt-1">{place.text}</p>}
              {map && (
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
