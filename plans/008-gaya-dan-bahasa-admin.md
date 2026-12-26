# 008 Gaya dan bahasa dashboard admin

**Status blokir:** TOUCHES-DS (memakai token yang sudah ada)
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: SEDANG. Detektor B-1 (66 kemunculan) dan ST-11.

- 66 warna heksa ditulis langsung di `AdminDashboard.js`, `KontenPanel.js`, `BerandaPanel.js`, `Sidebar.js`, dan `categories.js`. Abu-abunya kebiruan, berbeda dari situs publik.
- Teks abu `#6b7280` di atas `#f3f4f6` hanya 4,39:1, dan "Hapus" `#dc2626` di atas `#fee2e2` hanya 3,95:1. Minimal 4,5:1. Garis tepi kolom isian hanya 1,24:1.
- Emoji jam pasir masih ada di tombol simpan (`BerandaPanel.js:166`, `KontenPanel.js:446`).
- Bahasa campur: "Upload Gambar", "Update Konten", "slot tersisa", "Max 5MB/file". Tombol berkas menampilkan "Choose File".
- Hasil simpan memakai `alert()` bawaan browser, 15 tempat.
- Tidak ada `<main>` dan `<nav>`.
- Kolom "Kategori" dengan lencana "Aktif" tampak seperti isian, padahal tidak bisa diubah.

## Target
Panel admin memakai kelas Tailwind dan token `daun`, `kunyit`, `sogan`, kelas `.tombol`, serta istilah Indonesia yang tetap: Unggah, Simpan perubahan, Tambah, Hapus.

## Konvensi repo
Contoh formulir yang benar: `src/app/admin/login/page.js` (konstanta `field`).

## Langkah
1. Pindahkan gaya inline `BerandaPanel.js`, lalu `KontenPanel.js`, lalu `Sidebar.js` ke kelas Tailwind. Padanan: `#295b12` ke `daun-700`, `#17330b` ke `daun-900`, `#35701a` ke `daun-600`, `#e2edd5` ke `daun-100`, `#5b3717` ke `sogan`, `#6b7280` dan `#4b5563` ke `neutral-600`, `#1f2937` dan `#374151` ke `neutral-800`, `#f3f4f6` ke `daun-50`. Tepi isian: `border-daun-600`. Hapus: `text-red-800 bg-red-50`.
2. Hapus handler `onMouseEnter`/`onMouseLeave`; ganti dengan `hover:`.
3. Teks tombol: "Menyimpan...", "Simpan perubahan", "Tambah konten", "Tambah gambar". Label: "Unggah gambar", "Maks. 5 MB per foto. JPG, PNG, atau WebP.", "Sisa {n} foto".
4. Sembunyikan input berkas di `BerandaPanel.js` dengan `sr-only` dan pakai `label` bergaya `.tombol`, seperti pola unggah di `KontenPanel.js:353`.
5. Ganti `alert()` hasil simpan dengan satu state `pesan` yang tampil di atas panel dalam `<p role="status">`. Pertahankan `confirm()` untuk menghapus.
6. `<div className="admin-main-content">` menjadi `<main>`; menu sidebar dibungkus `<nav aria-label="Menu admin">`.
7. Hapus kolom Kategori; judul halaman sudah menyebutnya.

## Batas
Jangan ubah logika simpan. Kerjakan setelah 001 dan 006.

## Verifikasi
- `grep -rE '#[0-9a-f]{6}' src/app/components` kosong. Alur tambah, edit, hapus, unggah, dan keluar tetap jalan di 375px dan 1440px. axe tanpa pelanggaran kontras.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
