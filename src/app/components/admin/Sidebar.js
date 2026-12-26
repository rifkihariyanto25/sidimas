import { KATEGORI, TYPES } from '@/lib/kategori'

export default function Sidebar({ dashboardCount, items, loadError, adminEmail, activePage, isSidebarOpen, setIsSidebarOpen, handleKeluar, handlePageChange }) {
  const pages = [
    { value: 'dashboard', label: 'Gambar beranda', short: 'Foto', count: dashboardCount },
    ...TYPES.map((type) => ({
      value: type,
      label: KATEGORI[type].label,
      short: KATEGORI[type].label.slice(0, 3),
      count: loadError ? '-' : items.filter((item) => item.kategori === type).length,
    })),
  ]

  return (
    <aside
      id="menu-admin"
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-y-auto bg-daun-900 pt-20 text-white transition-all md:visible md:translate-x-0 md:pt-0 ${isSidebarOpen ? '' : 'invisible -translate-x-full md:w-24'}`}
    >
      <div className="hidden items-center justify-between border-b border-white/15 p-5 md:flex">
        {isSidebarOpen && <p className="text-xl font-extrabold">SIDimas admin</p>}
        <button
          type="button"
          className="h-11 w-11 rounded-lg bg-white/10 text-lg hover:bg-white/20"
          aria-label={isSidebarOpen ? 'Kecilkan menu' : 'Lebarkan menu'}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? '«' : '»'}
        </button>
      </div>

      <nav aria-label="Menu admin" className="grid gap-2 p-3">
        {pages.map(({ value, label, short, count }) => {
          const active = activePage === value
          return (
            <button
              key={value}
              type="button"
              aria-label={isSidebarOpen ? undefined : label}
              aria-current={active ? 'page' : undefined}
              onClick={() => handlePageChange(value)}
              className={`flex min-h-[48px] items-center gap-3 rounded-lg px-4 font-bold ${isSidebarOpen ? 'justify-between' : 'justify-center'} ${active ? 'bg-kunyit text-daun-900' : 'hover:bg-white/10'}`}
            >
              {isSidebarOpen ? <><span>{label}</span><span>{count}</span></> : <span aria-hidden="true">{short}</span>}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-white/15 p-3">
        {isSidebarOpen && <p className="px-1 pb-3 text-sm">Masuk sebagai <span className="block break-words font-bold">{adminEmail}</span></p>}
        <button type="button" onClick={handleKeluar} className="min-h-[48px] w-full rounded-lg border-2 border-white/40 font-bold hover:bg-white/10">
          Keluar
        </button>
      </div>
    </aside>
  )
}
