import Image from 'next/image'
import GagalMuat from './GagalMuat'
import { toImages } from '@/lib/konten'

export default function KontenPanel({ loadError, loadContents, items, label, title, setTitle, subtitle, setSubtitle, description, setDescription, funfact, setFunfact, isLoading, imagePreviews, isEditMode, handleMultipleImageChange, removeImage, clearAllImages, handleEdit, cancelEdit, handleSubmit, handleDelete }) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <section className="rounded-lg border border-daun-100 bg-white p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl">{isEditMode ? 'Edit konten' : 'Tambah konten'}</h2>
          {isEditMode && <button type="button" className="tombol-lembut" onClick={cancelEdit}>Batal edit</button>}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
          <div>
            <label htmlFor="konten-1" className="font-bold">Nama</label>
            <input id="konten-1" type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Baturraden" className="isian" />
          </div>
          <div>
            <label htmlFor="konten-2" className="font-bold">Keterangan singkat <span className="font-normal">(opsional)</span></label>
            <input id="konten-2" type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Contoh: lokasi atau ciri utamanya" className="isian" />
          </div>
          <div>
            <label htmlFor="konten-3" className="font-bold">Deskripsi</label>
            <textarea id="konten-3" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} className="isian" />
          </div>
          <div>
            <label htmlFor="konten-4" className="font-bold">Fakta menarik <span className="font-normal">(opsional)</span></label>
            <textarea id="konten-4" rows={2} value={funfact} onChange={(e) => setFunfact(e.target.value)} className="isian" />
          </div>

          <div role="group" aria-label="Foto">
            <p className="font-bold">Foto ({imagePreviews.length} dari 5)</p>
            {imagePreviews.length > 0 && (
              <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {imagePreviews.map((preview, index) => (
                  <li key={index}>
                    <Image src={preview.url} alt={`Foto ${index + 1}`} width={200} height={150} className="aspect-[4/3] w-full rounded-lg object-cover" />
                    <button type="button" className="tombol-hapus mt-2 w-full" aria-label={`Hapus foto ${index + 1}`} onClick={() => removeImage(index)}>Hapus</button>
                  </li>
                ))}
              </ul>
            )}
            {imagePreviews.length < 5 && (
              <>
                {/* The ring shows on the label because the input itself is hidden. */}
                <label className="tombol-lembut mt-3 w-full cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-daun-900">
                  Unggah gambar
                  <input key={imagePreviews.length} type="file" accept="image/*" multiple onChange={handleMultipleImageChange} className="sr-only" />
                </label>
                <p className="mt-2 text-sm text-neutral-700">Sisa {5 - imagePreviews.length} foto. Maks. 5 MB per foto. JPG, PNG, atau WebP.</p>
              </>
            )}
            {imagePreviews.length > 1 && <button type="button" className="tombol-hapus mt-3 w-full" onClick={clearAllImages}>Hapus semua foto</button>}
          </div>

          <button type="submit" disabled={isLoading} className="tombol disabled:opacity-60">
            {isLoading ? 'Menyimpan...' : isEditMode ? 'Simpan perubahan' : 'Tambah konten'}
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-daun-100 bg-white p-5 md:p-8">
        <h2 className="text-2xl">Daftar {label}{!loadError && ` (${items.length})`}</h2>
        <div className="mt-6">
          {loadError ? <GagalMuat onRetry={loadContents} /> : items.length === 0 ? (
            <p>Belum ada konten {label}. Tambahkan lewat formulir di halaman ini.</p>
          ) : (
            <ul className="grid gap-6">
              {items.map((item) => (
                <li key={item.id} className="border-t border-daun-100 pt-6">
                  <h3 className="break-words text-xl">{item.nama}</h3>
                  {item.subtittle && <p className="mt-1 break-words font-semibold text-sogan">{item.subtittle}</p>}
                  {item.deskripsi && <p className="mt-1 line-clamp-3 break-words">{item.deskripsi}</p>}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {toImages(item.gambar_url).map((url, index) => (
                      <Image key={url + index} src={url} alt={`${item.nama}, foto ${index + 1}`} width={96} height={72} className="h-16 w-20 rounded-lg object-cover" />
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button type="button" className="tombol-lembut" aria-label={`Edit ${item.nama}`} onClick={() => handleEdit(item)}>Edit</button>
                    <button type="button" className="tombol-hapus" aria-label={`Hapus ${item.nama}`} onClick={() => handleDelete(item.id)}>Hapus</button>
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
