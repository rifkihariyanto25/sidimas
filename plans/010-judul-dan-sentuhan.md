# 010 Urutan judul, jarak baris, dan area sentuh

**Status blokir:** TOUCHES-DS (`src/app/globals.css`)
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: RENDAH. axe `heading-order`, KR-3, KR-10.

- Halaman wisata, kuliner, budaya, dan cari melompat dari `h1` ke `h3`.
- `leading-tight` di `globals.css:9` kalah oleh kelas ukuran Tailwind, sehingga judul `md:text-5xl` dan `md:text-6xl` berjarak baris 1,0. Judul panjang di halaman detail tampak rapat.
- Tautan footer 40px (`Footer.js:21,34`); minimal 44px di layar sentuh. "Edit" dan "Hapus" admin 34 sampai 39px.
- Tombol tidak memberi respons saat ditekan.
- Di detail tanpa fakta, tombol peta turun 24px dari paragraf di sebelahnya (`DetailKonten.js:71`).

## Target
Urutan `h1`, `h2`, `h3` benar; jarak baris judul besar 1,1; area sentuh 44px.

## Konvensi repo
Teks khusus pembaca layar memakai `sr-only`, contoh di `src/app/page.js`.

## Langkah
1. `DaftarKonten.js`: tambahkan `<h2 className="sr-only">Daftar {name}</h2>` di awal `<section>`.
2. `tailwind.config.js`: `extend.fontSize` untuk `5xl: ['3rem', '1.1']` dan `6xl: ['3.75rem', '1.05']`.
3. `Footer.js`: `min-h-[40px]` menjadi `min-h-[44px]`; tautan menu diberi `min-w-[44px]`.
4. `globals.css`: tambah `active:scale-[0.96]` dan `transition` pada `.tombol` dan `.tombol-kuning`.
5. `DetailKonten.js:62`: beri `className="flex flex-col gap-6"`, lalu hapus `mt-6` pada tombol peta.

## Batas
Jangan ubah ukuran huruf selain jarak baris.

## Verifikasi
- axe tanpa `heading-order` di empat halaman. Judul dua baris di detail tidak bersentuhan.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
