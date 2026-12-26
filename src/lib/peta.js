// Titik di peta /wisata. `x` dan `y` letaknya di public/peta.webp dalam persen, dihitung dari koordinat
// foto Wikimedia Commons dan Wikipedia. Tempat yang berdekatan memakai satu titik supaya mudah dipencet.
// `sisi` menentukan arah tulisan, `geser` arah area sentuh, supaya titik yang rapat tidak saling menutupi.
export const TITIK = [
  { nama: 'Baturraden', x: 61.5, y: 11.3, sisi: 'kanan', isi: ['baturraden', 'pancuran-pitu', 'telaga-sunyi', 'hutan-pinus-limpakuwus'] },
  { nama: 'Cilongok', x: 44.2, y: 18.2, sisi: 'kiri', isi: ['curug-cipendok'] },
  { nama: 'Purwokerto', x: 62.5, y: 40.8, sisi: 'kiri', geser: 'atas', isi: ['menara-teratai', 'alun-alun-purwokerto'] },
  { nama: 'Sokaraja', x: 73.3, y: 48.6, sisi: 'kanan', isi: ['sroto-sokaraja', 'gethuk-goreng'] },
  { nama: 'Banyumas', x: 73.5, y: 61.5, sisi: 'kiri', geser: 'bawah', isi: ['kota-lama-banyumas', 'museum-wayang-banyumas', 'kelenteng-boen-tek-bio'] },
  { nama: 'Wangon', x: 29.4, y: 51.4, sisi: 'kiri', isi: ['masjid-saka-tunggal'] },
]
