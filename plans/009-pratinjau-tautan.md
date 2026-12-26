# 009 Tautan detail tampil generik saat dibagikan

**Status blokir:** tidak ada
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: SEDANG. Berkas: `src/app/[kategori]/[id]/page.js:7`.

`generateMetadata` hanya mengembalikan judul kategori. Tautan satu curug yang dikirim lewat WhatsApp tampil sebagai "Wisata Banyumas" dengan foto lengger bawaan. Judul yang benar baru dipasang di browser (`DetailKonten.js:17`), jadi perayap tidak melihatnya. Alamat id yang tidak ada juga tetap berstatus 200.

## Target
Judul, deskripsi, dan foto pratinjau berasal dari kontennya. Bila server data gagal, kembali ke judul kategori.

## Konvensi repo
`toItem` di `src/lib/konten.js` dan `supabase` di `src/lib/supabase.js` bisa dipakai di server.

## Langkah
1. Di `page.js`, buat fungsi `ambil(kategori, id)` dengan `cache` dari `react`: `supabase.from('konten_' + kategori).select('*').eq('id', id).maybeSingle()`, lalu `toItem`. Panggil hanya setelah `TYPES.includes(kategori)`.
2. `generateMetadata`: kembalikan `title`, `description: (subtitle || description).slice(0, 155)`, dan `openGraph.images: [images[0]]` bila ada.
3. Hapus `useEffect` judul di `DetailKonten.js:17-19`.

## Batas
Jangan ubah alamat halaman. Biarkan `DetailKonten` tetap mengambil datanya sendiri.

## Verifikasi
- `curl` halaman detail memuat `og:title` dan `og:image` konten. Saat data gagal, halaman tetap terbuka.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
