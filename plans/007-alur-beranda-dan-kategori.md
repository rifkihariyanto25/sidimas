# 007 Beranda terasa templat, dan ajakan salah sasaran

**Status blokir:** REQUIRES-APPROVAL
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: SEDANG. Penilaian (DEC-1) dan pengukuran.

- Ajakan "Baca lima tempat pilihan kami" menuju `/wisata` (`page.js:81`), padahal daftar itu berada 2246px di bawah pada HP dengan 4 konten, dan makin jauh saat konten bertambah.
- Galeri "Sudut-sudut Banyumas" (`page.js:56-71`) adalah mosaik tujuh foto yang tidak bisa ditekan. Bentuknya umum pada templat, dan sebagian fotonya sudah tampil di tempat lain.
- Tiga bagian kategori memakai resep yang sama: foto, judul, daftar, tombol.
- Di 375x667, kartu pertama halaman kategori baru muncul di 717px, di bawah layar pertama.

## Target
**Keputusan pemilik untuk galeri, pilih satu:**
- **A. Hapus galeri.** Beranda lebih pendek dan fokus ke isi. Tujuh foto tidak lagi tampil di beranda.
- **B. Pertahankan, tetapi setiap foto menuju pencarian yang sesuai**, misalnya `/cari?q=kota lama`. Hasilnya bisa kosong jika kontennya belum diisi admin.

Rekomendasi auditor: A. Langkah 1 dan 2 tidak bergantung pada pilihan ini.

## Konvensi repo
Tautan ke bagian halaman memakai `id` biasa. Navbar bersifat `sticky` setinggi 76px.

## Langkah
1. `Rekomendasi.js`: tambah `id="rekomendasi"` dan `scroll-mt-24` pada `<section>`. `page.js:81`: `href="/wisata#rekomendasi"`, teks tombol "Lihat lima tempat".
2. `KategoriPage.js`: foto HP `h-56` menjadi `h-36`; `py-10` menjadi `py-6`.
3. A: hapus `GALERI` dan bagiannya, lalu hapus dari `public/` berkas yang tidak lagi dirujuk (periksa dengan `grep -r`). B: bungkus tiap `figure` dengan `Link`.

## Batas
Jangan ubah bagian pembuka beranda atau maskot.

## Verifikasi
- 375x667: kartu pertama terlihat tanpa menggulir. Klik ajakan di beranda langsung mendarat di judul lima tempat.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
