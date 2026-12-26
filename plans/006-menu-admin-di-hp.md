# 006 Menu admin di HP

**Status blokir:** tidak ada
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: TINGGI untuk admin di HP. Direproduksi di 375x667.

- Tombol "Budaya" tertutup kotak akun, sehingga bagian tengahnya tidak bisa ditekan. Kotak itu `position: absolute; bottom: 0` (`Sidebar.js:207`).
- Saat menu tertutup, lima tombolnya tetap bisa dicapai dengan Tab di luar layar (`AdminDashboard.js`, `.admin-sidebar`).
- `aria-label="Toggle Menu"` berbahasa Inggris dan tidak sama dengan teks tombol "Menu"/"Tutup" (`AdminDashboard.js:470`). `aria-expanded` tidak ada, Escape tidak menutup.
- Di mode menu kecil desktop, Beranda dan Budaya sama-sama tampil sebagai huruf "B".

## Target
Sidebar berupa kolom flex, kotak akun terdorong ke bawah dan ikut tergulir. Menu tertutup di HP memakai `visibility: hidden`.

## Konvensi repo
Pola menu yang benar ada di `src/app/components/Navbar.js` (`aria-expanded`, Escape).

## Langkah
1. `Sidebar.js` pembungkus utama: tambah `display: 'flex', flexDirection: 'column'`, dan ganti `height: '100vh'` menjadi `'100dvh'`.
2. Kotak akun: hapus `position`, `bottom`, `left`, `right`; tambah `marginTop: 'auto'`.
3. CSS HP `.admin-sidebar`: tambah `visibility: ${isSidebarOpen ? 'visible' : 'hidden'}`.
4. Tombol menu: hapus `aria-label`, tambah `aria-expanded={isSidebarOpen}` dan penutupan dengan Escape seperti `Navbar.js`.
5. Mode kecil: tampilkan tiga huruf, `{cat.label.slice(0, 3)}` dan `Ber` untuk Beranda (Wis, Kul, Bud).

## Batas
Jangan ubah urutan menu.

## Verifikasi
- 375x667: keempat menu dan Keluar bisa ditekan. Tab setelah tombol Menu langsung masuk ke isi halaman saat menu tertutup.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
