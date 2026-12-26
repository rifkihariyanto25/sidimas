const PATHS = {
  beranda: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  wisata: 'M2 20l7-13 4 7 3-4 6 10z',
  kuliner: 'M3 11h18a9 9 0 0 1-18 0zM8 7V4M12 7V3M16 7V4',
  budaya: 'M5 4c4 2 10 2 14 0v7a7 7 0 0 1-14 0zM8.5 9.5h2M13.5 9.5h2M9.5 13.5c1.5 1.5 3.5 1.5 5 0',
  cari: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  peta: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  kembali: 'M15 5l-7 7 7 7',
}

export default function Ikon({ nama, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={PATHS[nama]} />
    </svg>
  )
}
