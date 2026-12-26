'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Ikon from './Ikon'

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

  return (
    <>
      <a href="#isi" className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:z-[60] focus-visible:bg-white focus-visible:p-3">
        Lewati ke isi
      </a>
      <header className="border-b border-daun-100 bg-white md:sticky md:top-0 md:z-40">
        <div className="wadah flex h-16 items-center md:h-[72px]">
          <Link href="/" className="flex h-full items-center">
            <Image src="/logo.png" alt="SIDimas" width={256} height={229} className="h-12 w-auto md:h-14" priority />
          </Link>
          <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-50 border-t border-daun-100 bg-white p-1.5 md:static md:ml-auto md:border-0 md:p-0">
            <ul className="grid grid-cols-5 gap-1 md:flex">
              {LINKS.map(([href, label, icon]) => {
                const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl text-[13px] font-bold leading-tight transition active:scale-[0.96] md:min-h-[48px] md:flex-row md:px-4 md:text-base ${
                        active ? 'bg-daun-700 text-white' : 'text-daun-900 hover:bg-daun-100'
                      }`}
                    >
                      <Ikon nama={icon} className={`h-6 w-6 md:hidden ${active ? 'membal' : ''}`} />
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
