# 001 Dashboard admin: edit bisa gagal diam-diam

**Status blokir:** tidak ada
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: KRITIS. Fungsional, sudah direproduksi dengan data tiruan. Berkas: `src/app/components/AdminDashboard.js`.

1. Foto yang ditambahkan saat **mengedit** konten yang sudah punya foto tidak diunggah, tetapi muncul "Konten berhasil diupdate!". `handleEdit` (baris 150) mengisi `imagePreviews` tanpa mengisi `imageFiles`, sehingga indeks keduanya tidak sejajar. Filter di `handleSubmit` membuang berkas baru:
```js
const newFiles = imageFiles.filter((_, index) => !imagePreviews[index]?.isExisting)
```
2. Mulai edit di Wisata, pindah ke Kuliner, lalu simpan: permintaan terkirim ke `konten_kuliner` dengan id wisata. Nol baris berubah, tetapi pesannya tetap berhasil. Penyebab: `handlePageChange` memanggil `setCategory(page)` walau sedang mengedit.
3. Mengedit konten tanpa foto tidak mengosongkan pratinjau yang tersisa dari konten sebelumnya.

## Target
- Berkas baru diambil dari `imagePreviews`, yang sudah menyimpan `file`: `const newFiles = imagePreviews.filter((p) => !p.isExisting).map((p) => p.file)`.
- Pindah halaman saat mengedit membatalkan edit.
- `update` yang mengembalikan nol baris dianggap gagal.

## Konvensi repo
Pola error yang sudah ada: `if (error) throw error`, lalu ditangkap di `catch` dengan pesan `Gagal menyimpan konten: ...`.

## Langkah
1. Di `handleSubmit`, ganti definisi `newFiles` dengan versi pada Target.
2. Hapus state `imageFiles` dan semua `setImageFiles`. Tidak ada pemakai lain setelah langkah 1.
3. Di `handleEdit`, panggil `clearAllImages()` sebelum `if (item.gambar_url)`.
4. Di `handlePageChange`, ganti `if (!isEditMode) {...}` menjadi pemanggilan `cancelEdit()` tanpa syarat, lalu `setActivePage(page)` dan `setCategory(page)` setelahnya.
5. Setelah `update(...).select()`, tambahkan `if (!data?.length) throw new Error('Konten tidak ditemukan atau akun ini tidak berhak mengubahnya.')`.

## Batas
Jangan ubah `useBeranda.js`, format `gambar_url` (`|||`), atau aturan RLS.

## Verifikasi
- Edit konten berfoto, tambah satu foto, simpan: ada satu permintaan ke `/storage/`, dan `gambar_url` memuat dua alamat.
- Edit wisata lalu klik Kuliner: formulir kosong dan tidak ada PATCH.
- PATCH yang mengembalikan `[]` menampilkan pesan gagal.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
