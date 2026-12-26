# 011 Isi lima tempat rekomendasi

**Status blokir:** REQUIRES-APPROVAL
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: SEDANG. Aturan XP-33. Berkas: `src/app/wisata/page.js`.

- "Cafe Serayu: Tempat singgah untuk makan dan minum di sela perjalanan." adalah teks pengisi yang berlaku untuk kafe mana pun. Datanya tidak ditemukan saat riset.
- "Manggala Ranch" (Cilongok) dan "Menggala Ranch" (Pekuncen) adalah dua tempat berbeda. Foto `manggala_ranch.webp` belum dipastikan milik yang mana.

## Target
**Keputusan pemilik:**
- Cafe Serayu: **A.** beri satu fakta yang benar (alamat, menu, atau pemandangan), atau **B.** hapus dan ubah judul menjadi "Mulai dari empat tempat ini".
- Ranch: pastikan nama yang sesuai dengan foto.

## Konvensi repo
Satu kalimat, fakta konkret, tanpa kata sifat pujian. Contoh: butir Kota Lama Banyumas.

## Langkah
1. Terapkan pilihan pemilik di konstanta `PLACES`.
2. Bila B, ubah juga "lima tempat" di `src/app/page.js:79` dan teks tombol dari rencana 007.
3. Sesuaikan nama ranch di `PLACES` dan keterangan foto di `src/app/page.js:10`.

## Batas
Jangan mengarang fakta.

## Verifikasi
- Tautan Google Maps kelima tempat membuka lokasi yang benar.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
