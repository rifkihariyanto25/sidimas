'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const LINKS = [
  ['/', 'Beranda'],
  ['/wisata', 'Wisata'],
  ['/kuliner', 'Kuliner'],
  ['/budaya', 'Budaya'],
  ['/cari', 'Cari'],
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-daun-100 bg-white">
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3">
        Lewati ke isi
      </a>
      <div className="wadah flex flex-wrap items-center justify-between">
        <Link href="/" className="flex h-[76px] items-center">
          <Image src="/logo.png" alt="SIDimas" width={256} height={229} className="h-[60px] w-auto" priority />
        </Link>
        <button
          type="button"
          className="min-h-[44px] rounded-lg border-2 border-daun-700 px-4 font-bold text-daun-700 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Tutup' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Menu utama" className={`${open ? 'block' : 'hidden'} w-full pb-4 md:block md:w-auto md:pb-0`}>
          <ul className="flex flex-col md:flex-row md:gap-2">
            {LINKS.map(([href, label]) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center rounded-lg px-4 font-semibold hover:bg-daun-50 ${
                      active ? 'bg-daun-100 text-daun-900' : 'text-neutral-700'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
