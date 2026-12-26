# 002 Identitas sogan dan lumbon nyaris tidak terlihat

**Status blokir:** TOUCHES-DS (`tailwind.config.js`, `src/app/globals.css`)
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: TINGGI. Penilaian, bertentangan dengan kebutuhan pemilik dan README bagian Design.

`text-sogan` hanya dipakai sekali di seluruh situs, yaitu label kategori 14px di halaman Cari (`src/app/components/KontenCard.js:15`). Lumbon hanya muncul di footer, login, dan pengganti foto. Akibatnya beranda, wisata, kuliner, budaya, dan detail terbaca sebagai templat hijau biasa. Kotak judul kategori (`KategoriPage.js:12`) adalah bidang hijau polos yang sama di tiga halaman.

## Target
- Token: `sogan: { DEFAULT: '#5b3717', 50: '#f8f1e7', 300: '#cfae86' }`.
- Bagian Rekomendasi memakai latar `bg-sogan-50` dan garis `border-sogan-300`.
- Tautan teks `.tautan` memakai `text-sogan`, hover `text-daun-900`.
- Panel judul kategori memakai pola lumbon.
- Hijau tetap untuk tombol dan judul, kuning tetap untuk aksi utama di atas gelap.

## Konvensi repo
Warna memakai nama lokal di `tailwind.config.js` (`daun`, `kunyit`, `sogan`). Contoh pola lumbon yang benar: `src/app/components/Footer.js:6`.

## Langkah
1. Ubah token `sogan` di `tailwind.config.js` seperti Target. Kelas `text-sogan` tetap berlaku.
2. `Rekomendasi.js`: `bg-daun-50` menjadi `bg-sogan-50`; `border-daun-300` menjadi `border-sogan-300`.
3. `globals.css`: `.tautan` memakai `text-sogan`.
4. `KategoriPage.js:14`: tambahkan `relative` pada div judul, lalu di awal isinya sisipkan `<div className="lumbon absolute inset-0 opacity-20" aria-hidden="true" />`. Beri `relative` pada `h1` dan `p`.
5. `DetailKonten.js`: bagian "lainnya" memakai `bg-sogan-50`.

## Batas
Jangan ubah `lumbon.svg`, warna tombol, atau logo. Jangan menambah warna keempat.

## Verifikasi
- Tangkapan layar lima halaman publik di 375px dan 1440px: sogan dan lumbon terlihat tanpa menggulir sampai footer.
- Kontras teks putih di atas panel lumbon minimal 4,5:1.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
