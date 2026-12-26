import Image from 'next/image'
import GagalMuat from './GagalMuat'
import { KATEGORI, TYPES } from '@/lib/kategori'

export default function BerandaPanel({ loadError, loadDashboardContents, dashboardItems, dashboardCategory, setDashboardCategory, dashboardImagePreview, editingDashboardId, handleDashboardImageChange, handleDashboardSubmit, handleDashboardDelete, handleDashboardEdit, cancelDashboardEdit, isLoading, resetKey }) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <section className="rounded-lg border border-daun-100 bg-white p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl">{editingDashboardId ? 'Edit gambar' : 'Tambah gambar'}</h2>
          {editingDashboardId && <button type="button" className="tombol-lembut" onClick={cancelDashboardEdit}>Batal edit</button>}
        </div>

        <form onSubmit={handleDashboardSubmit} className="mt-6 grid gap-5">
          <div>
            <label htmlFor="beranda-1" className="font-bold">Kategori</label>
            <select id="beranda-1" value={dashboardCategory} onChange={(e) => setDashboardCategory(e.target.value)} className="isian">
              {TYPES.map((type) => <option key={type} value={type}>{KATEGORI[type].label}</option>)}
            </select>
          </div>

          <div>
            {/* The ring shows on the label because the input itself is hidden. */}
            <label className="tombol-lembut w-full cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-daun-900">
              Unggah gambar
              <input key={resetKey} type="file" accept="image/*" onChange={handleDashboardImageChange} className="sr-only" />
            </label>
            <p className="mt-2 text-sm text-neutral-700">Maks. 5 MB per foto. JPG, PNG, atau WebP.</p>
          </div>

          {dashboardImagePreview && (
            <div className="relative h-52 overflow-hidden rounded-lg">
              <Image src={dashboardImagePreview} alt="Foto yang akan disimpan" fill sizes="600px" className="object-cover" />
            </div>
          )}

          <button type="submit" disabled={isLoading} className="tombol disabled:opacity-60">
            {isLoading ? 'Menyimpan...' : editingDashboardId ? 'Simpan perubahan' : 'Tambah gambar'}
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-daun-100 bg-white p-5 md:p-8">
        <h2 className="text-2xl">Daftar gambar beranda{!loadError && ` (${dashboardItems.length})`}</h2>
        <div className="mt-6">
          {loadError ? <GagalMuat onRetry={loadDashboardContents} /> : dashboardItems.length === 0 ? (
            <p>Belum ada gambar beranda. Unggah satu lewat formulir di halaman ini.</p>
          ) : (
            <ul className="grid gap-4">
              {dashboardItems.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-4 border-t border-daun-100 pt-4">
                  <Image src={item.gambar_url} alt={`Gambar beranda ${item.kategori}`} width={96} height={96} className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-bold text-daun-900">{KATEGORI[item.kategori].label}</p>
                    <p className="text-sm text-neutral-700">
                      {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="tombol-lembut" onClick={() => handleDashboardEdit(item)}>Edit</button>
                    <button type="button" className="tombol-hapus" onClick={() => handleDashboardDelete(item.id)}>Hapus</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
