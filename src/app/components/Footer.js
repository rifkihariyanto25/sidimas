import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-daun-900 pb-20 text-daun-100 md:pb-0">
      <div className="lumbon h-[90px] opacity-60" aria-hidden="true" />
      <div className="wadah grid gap-8 py-10 md:py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-xl font-extrabold text-white">SIDimas</p>
          <p className="mt-3 max-w-md">
            Sistem Informasi Digital Banyumas. Informasi wisata, kuliner, dan budaya Banyumas yang praktis dan mudah
            diakses.
          </p>
        </div>
        <nav aria-label="Menu bawah" className="hidden md:block">
          <h2 className="text-base text-white">Jelajahi</h2>
          <ul className="mt-2">
            {[['/wisata', 'Wisata'], ['/kuliner', 'Kuliner'], ['/budaya', 'Budaya'], ['/cari', 'Cari']].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-kunyit hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base text-white">Hubungi kami</h2>
          <address className="mt-2 not-italic">
            <p className="py-2">Jl. DI Panjaitan No. 128</p>
            <a href="tel:+6285155112781" className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-kunyit hover:underline">
              +62 851-5511-2781
            </a>
          </address>
        </div>
      </div>
      <p className="wadah border-t border-white/15 py-5 text-sm">© 2025 SIDimas. Kredit foto tercantum di halaman tiap tempat.</p>
    </footer>
  )
}
