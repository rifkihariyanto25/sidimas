# 003 Fokus keyboard dan foto terpilih sulit terlihat

**Status blokir:** TOUCHES-DS (`src/app/globals.css`)
Kanon: salinan bawaan plugin `public-2026.11.06-1`, belum diverifikasi lewat server MCP. Commit yang diaudit: `18d7ddf`.

## Masalah
Keparahan: TINGGI. Aksesibilitas (WCAG 1.4.11 dan 2.4.7), hasil hitung.

- `globals.css:10`: `outline: 3px solid theme('colors.kunyit.dark')` hanya 2,08:1 di atas putih dan 1,23:1 di atas kuning. Minimal 3:1.
- Bingkai foto terpilih `border-kunyit` hanya 1,68:1 di atas putih (`SorotanKategori.js`, `DetailKonten.js:52`).
- Lima kolom admin memakai `outline: 'none'` (`BerandaPanel.js:83`, `KontenPanel.js:85,124,197,238`). Pilihan kategori di `BerandaPanel.js` tidak punya penanda fokus sama sekali.

## Target
Cincin ganda yang terlihat di latar terang, gelap, dan kuning:
```css
:focus-visible { outline: 3px solid theme('colors.kunyit.DEFAULT'); outline-offset: 0; box-shadow: 0 0 0 6px theme('colors.daun.900'); }
```
Foto terpilih: `border-daun-700` di latar terang, `border-kunyit` hanya di bagian gelap (budaya).

## Konvensi repo
Gaya fokus diatur sekali di `@layer base`.

## Langkah
1. Ganti aturan `:focus-visible` di `globals.css`.
2. `DetailKonten.js:52`: `border-kunyit` menjadi `border-daun-700`.
3. `SorotanKategori.js`: pakai `${dark ? 'border-kunyit' : 'border-daun-700'}` untuk foto aktif.
4. Hapus lima baris `outline: 'none'` beserta pasangan `onFocus`/`onBlur` yang mengubah `borderColor`.

## Batas
Jangan ubah warna tombol.

## Verifikasi
- Tekan Tab di beranda, login, dan admin: cincin terlihat pada setiap elemen, termasuk di bagian kuning dan hijau tua.
- `npm test`, `npm run lint`, dan `npm run build` tanpa error.
