# 004 Foto dari database dimuat dalam ukuran asli

**Status blokir:** REQUIRES-APPROVAL
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: TINGGI untuk pengunjung HP. Berkas: `src/app/components/Foto.js:12`.

Semua foto konten memakai `<img src>` langsung ke Supabase. Admin boleh mengunggah sampai 5 MB per foto, sehingga daftar 9 kartu bisa mencapai puluhan MB saat digulir. Ukuran nyata di database belum bisa diukur karena Supabase tidak terjangkau saat audit. Terkait: `next.config.mjs` mengizinkan `hostname: '**'`, sehingga siapa pun bisa memakai pengoptimal gambar situs ini untuk alamat mana saja.

## Target
**Keputusan pemilik, pilih satu:**
- **A. `next/image` di `Foto.js`.** Foto lama dan baru langsung ringan. Memakai kuota optimasi gambar Vercel.
- **B. Kecilkan di browser saat admin mengunggah** (maks. 1600px, WebP). Tidak memakai kuota, tetapi foto lama tetap berat sampai diunggah ulang.

Rekomendasi auditor: A.

## Konvensi repo
Contoh pemakaian `next/image`: `src/app/page.js:63`.

## Langkah
Untuk A:
1. `next.config.mjs`: ganti `hostname: '**'` dengan `cijfaqnzywjrbzqvgrnd.supabase.co`.
2. `Foto.js`: ganti `<img>` dengan `<Image fill sizes={sizes}>` di dalam `<div className="relative ...">`. Prop baru `sizes`, bawaan `(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw`. Pertahankan `onError`.
3. `DetailKonten.js:42`: `sizes="(min-width: 1152px) 1088px, 100vw"`. Foto kecil: `sizes="112px"`.

Untuk B:
1. Buat `src/lib/kecilkanFoto.js` memakai `createImageBitmap` dan `canvas.toBlob('image/webp', 0.82)`.
2. Panggil sebelum `.upload(...)` di `AdminDashboard.js` dan `useBeranda.js`.
3. Batasi `hostname` seperti A langkah 1.

## Batas
Jangan hapus foto lama dari Storage.

## Verifikasi
- Di tab Network pada 375px, foto kartu di bawah 100 KB. Foto rusak tetap menampilkan pola lumbon.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
