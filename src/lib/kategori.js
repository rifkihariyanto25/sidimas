// `pita` dan `warnaJudul` mewarnai semua halaman kategori itu. `bingkai` bentuk fotonya: daun, piring, dan panggung.
export const KATEGORI = {
  wisata: {
    label: 'Wisata',
    tempat: 'Di lereng',
    motif: 'motif-wisata',
    pita: 'bg-daun-900 text-white',
    warnaJudul: 'text-kunyit',
    bingkai: 'rounded-[50%_50%_50%_12%] aspect-square',
    judul: 'Wisata Banyumas',
    ringkas: 'Udara sejuk di lereng Gunung Slamet, curug, hutan pinus, dan sudut kota lama.',
    foto: '/limpakuwus.webp',
  },
  kuliner: {
    label: 'Kuliner',
    tempat: 'Di dapur',
    motif: 'motif-kuliner',
    pita: 'bg-kunyit text-daun-900',
    warnaJudul: 'text-daun-900',
    bingkai: 'rounded-full aspect-square',
    judul: 'Kuliner Banyumas',
    ringkas: 'Mendoan hangat, sroto Sokaraja, hingga gethuk goreng yang bikin kangen.',
    foto: '/getuk.webp',
  },
  budaya: {
    label: 'Budaya',
    tempat: 'Di panggung',
    motif: 'motif-budaya',
    pita: 'bg-sogan text-white',
    warnaJudul: 'text-kunyit',
    bingkai: 'rounded-b-2xl rounded-t-full aspect-[4/5]',
    judul: 'Budaya Banyumas',
    ringkas: 'Lengger, ebeg, calung, dan wayang kulit gagrag Banyumasan yang masih dimainkan.',
    foto: '/jaranan.webp',
  },
}

export const TYPES = Object.keys(KATEGORI)
