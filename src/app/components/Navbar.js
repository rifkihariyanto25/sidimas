'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Ikon from './Ikon'
import Logo from './Logo'
import { KATEGORI } from '@/lib/kategori'

const LINKS = [
  ['/', 'Beranda', 'beranda'],
  ['/wisata', 'Wisata', 'wisata'],
  ['/kuliner', 'Kuliner', 'kuliner'],
  ['/budaya', 'Budaya', 'budaya'],
  ['/cari', 'Cari', 'cari'],
]

// One menu: a tab bar at the bottom of the screen on phones, inside the header on larger screens.
export default function Navbar() {
  const pathname = usePathname()
  // Kepala halaman menyatu dengan warna kategori di bawahnya.
  const pita = KATEGORI[pathname.split('/')[1]]?.pita || 'bg-kunyit text-daun-900'

  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-3">
        Lewati ke isi
      </a>
      <header className={`kertas relative md:sticky md:top-0 md:z-40 ${pita}`}>
        <div className="wadah flex h-16 items-center md:h-[72px]">
          <Link href="/" className="flex h-full items-center">
            <Logo className="text-3xl md:text-4xl" />
          </Link>
          <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-daun-900 p-1.5 text-white md:static md:ml-auto md:border-0 md:bg-transparent md:p-0 md:text-inherit">
            <ul className="grid grid-cols-5 gap-1 md:flex">
              {LINKS.map(([href, label, icon]) => {
                const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl text-[13px] font-bold leading-tight transition active:scale-[0.96] md:min-h-[48px] md:flex-row md:px-4 md:text-base ${
                        active ? 'bg-kunyit text-daun-900 md:bg-sogan-50' : 'hover:underline hover:decoration-2 hover:underline-offset-4'
                      }`}
                    >
                      <Ikon nama={icon} className="h-6 w-6 md:hidden" />
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}
