# 005 State loading, kosong, dan gagal

**Status blokir:** tidak ada
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: TINGGI. Aturan ST-4 dan XP-33, sebagian diukur.

- Admin: jika data gagal dimuat, tampil "Belum ada gambar beranda" dan jumlah 0 (`AdminDashboard.js:93`, `useBeranda.js:30`). Admin bisa mengira datanya hilang.
- Detail: loading hanya "Memuat..." di halaman kosong (`DetailKonten.js:25`), lalu isi melompat. Pergeseran tata letak terukur 0,285 (batas baik 0,1).
- Beranda: daftar judul tidak punya ruang cadangan (`SorotanKategori.js`). Halaman bertambah dari 4812px ke 5585px di 375px setelah data tiba.
- Pesan gagal selalu menyalahkan internet pengunjung, juga saat servernya yang bermasalah (`DaftarKonten.js`, `DetailKonten.js:26`).
- Kosong: kotak pencarian tetap tampil tanpa isi, dan tidak ada langkah berikutnya.
- Detail yang gagal atau tidak ditemukan tidak punya `h1`.

## Target
- Gagal: "Daftar kuliner belum bisa ditampilkan. Server kami tidak merespons. Coba muat ulang beberapa saat lagi." dengan tombol "Muat ulang daftar".
- Kosong: sembunyikan pencarian, tampilkan "Belum ada kuliner yang ditambahkan." dan tautan ke dua kategori lain.
- Detail loading: kerangka dengan bentuk akhir.
- Admin: status `error` terpisah dari kosong, dengan tombol muat ulang.

## Konvensi repo
Kerangka loading yang sudah ada: `DaftarKonten.js` (`bg-daun-100`, `aria-hidden`). Hook `useKonten` sudah mengembalikan `status` dan `reload`.

## Langkah
1. `DetailKonten.js`: saat `loading`, render kerangka `h-12 w-3/4 rounded-lg bg-daun-100` untuk judul dan `aspect-[4/3] md:aspect-[16/8]` untuk foto; teks status menjadi `sr-only`.
2. `DetailKonten.js`: saat `error` atau tidak ditemukan, ganti `<p>` dengan `<h1 className="text-3xl">` di dalam pembungkus `role="status"`.
3. `SorotanKategori.js`: ambil `status` dari `useKonten`; saat `loading`, render 4 baris `min-h-[52px] border-t` kosong.
4. Ganti teks gagal di `DaftarKonten.js` dan `DetailKonten.js` seperti Target.
5. `DaftarKonten.js`: saat `ready` dan `items.length === 0`, sembunyikan kotak cari dan tampilkan tautan `.tautan` ke kategori lain dari `KATEGORI`.
6. Admin: tambah state `loadError` di `AdminDashboard.js` dan `useBeranda.js`; isi di `catch`. Panel menampilkan "Data gagal dimuat" dan tombol "Muat ulang", dan sidebar menampilkan `-` alih-alih 0.

## Batas
Jangan ubah `useKonten` selain yang diperlukan.

## Verifikasi
- Uji empat kondisi (lambat 1,5 dtk, kosong, 403, jaringan putus) di 375px dan 1440px. CLS detail di bawah 0,1.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
