// Isi halaman wisata, kuliner, dan budaya. Tambah atau ubah konten di sini, urutannya sama dengan di halaman.
// `kataLain` berisi ejaan lain yang mungkin diketik di pencarian. Tidak tampil di halaman.
// `id` menjadi alamat halaman, misalnya /wisata/baturraden. Fotonya ada di public/konten.
// Foto dari Wikimedia Commons wajib mencantumkan pembuat dan lisensinya.
const commons = (src, alt, pembuat, lisensi, berkas) => ({
  src: `/konten/${src}.webp`,
  alt,
  kredit: `${pembuat}, ${lisensi}`,
  tautan: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(berkas)}`,
})

export const KONTEN = [
  {
    id: 'baturraden',
    kataLain: 'baturaden batu raden',
    type: 'wisata',
    title: 'Lokawisata Baturraden',
    subtitle: 'Kecamatan Baturraden, sekitar 15 km di utara Purwokerto',
    description: `Baturraden berada di lereng selatan Gunung Slamet, sekitar 640 meter di atas permukaan laut. Udaranya lebih sejuk daripada Purwokerto, dan Sungai Gumawang mengalir di tengah kawasan wisatanya.

Dari Jembatan Merah kamu bisa melihat air terjun jatuh di antara tebing batu. Pancuran Pitu dan Telaga Sunyi juga dekat dari sini, jadi ketiganya bisa dikunjungi dalam satu hari.`,
    funfact: '',
    images: [
      commons('baturraden', 'Air terjun Sungai Gumawang di bawah Jembatan Merah Baturraden', 'Medelam', 'CC BY-SA 4.0', 'Jembatan Merah dan Sungai Gumawang di Lokawisata Baturraden (2026).jpg'),
      commons('baturraden-gerbang', 'Gerbang hitam keemasan Lokawisata Baturraden dengan patung punakawan di sisi kanan', 'Medelam', 'CC BY-SA 4.0', 'Gerbang Lokawisata Baturraden (2026).jpg'),
      commons('baturraden-theater-alam', 'Badan pesawat yang dijadikan Theater Alam di Baturraden, difoto pada 2015', 'Crisco 1492', 'CC BY-SA 4.0', 'Theater Alam, Baturraden, Purwokerto 2015-03-23 01.jpg'),
    ],
    sumber: [{ nama: 'Dinporabudpar Banyumas', url: 'https://dinporabudpar.banyumaskab.go.id/read/29551' }],
  },
  {
    id: 'curug-cipendok',
    kataLain: 'air terjun',
    type: 'wisata',
    title: 'Curug Cipendok',
    subtitle: 'Desa Karangtengah, Kecamatan Cilongok, sekitar 25 km di barat Purwokerto',
    description: `Curug Cipendok jatuh dari ketinggian sekitar 92 meter ke kolam di dasar tebing. Letaknya di kawasan hutan lindung, sehingga tebing di sekelilingnya masih rapat oleh pohon dan pakis.

Kamu perlu berjalan kaki lewat jalur batu untuk sampai ke sana. Ada juga menara pandang untuk melihat curug dari jauh. Pakai sepatu yang tidak licin, karena jalurnya lembap.`,
    funfact: '',
    images: [
      commons('curug-cipendok', 'Curug Cipendok jatuh ke kolam di tengah hutan', 'Crisco 1492', 'CC BY-SA 3.0', 'Curug Cipendok, Purwokerto, 2015-03-22.jpg'),
      commons('curug-cipendok-jalur', 'Jalur batu di tengah hutan menuju Curug Cipendok', 'Crisco 1492', 'CC BY-SA 4.0', 'Pathway to Curug Cipendok, Purwokerto 2015-03-22.jpg'),
    ],
    sumber: [{ nama: 'Dinporabudpar Banyumas', url: 'https://dinporabudpar.banyumaskab.go.id/read/18965' }],
  },
  {
    id: 'pancuran-pitu',
    kataLain: 'pancuran tujuh air panas',
    type: 'wisata',
    title: 'Pancuran Pitu',
    subtitle: 'Tujuh mata air panas belerang di Baturraden',
    description: `Pitu berarti tujuh dalam bahasa Jawa. Di tempat ini tujuh pancuran air panas keluar berdampingan dari lereng Gunung Slamet, lalu mengalir di atas batu yang berwarna jingga keemasan.

Warna itu berasal dari endapan mineral yang dibawa air panas. Catatan suhunya berbeda-beda dan bisa sangat panas di dekat sumbernya, jadi tanyakan dulu ke petugas bagian mana yang aman untuk berendam.`,
    funfact: 'Cerita turun-temurun menyebut Ki Juru Mertani sebagai orang yang menemukan tujuh pancuran ini.',
    images: [
      commons('pancuran-pitu', 'Air panas mengalir dari tujuh pancuran di atas batu berwarna jingga', 'Crisco 1492', 'CC BY-SA 4.0', 'Pancuran Tujuh, near Baturraden, Purwokerto 2015-03-23 02.jpg'),
      commons('pancuran-pitu-kolam', 'Tujuh pancuran berjajar di atas batu berlapis endapan kuning dan hijau', 'Crisco 1492', 'CC BY-SA 4.0', 'Pancuran Tujuh, near Baturraden, Purwokerto 2015-03-23 03.jpg'),
    ],
    sumber: [
      { nama: 'Mongabay Indonesia', url: 'https://mongabay.co.id/2017/07/02/ini-kawasan-wisata-alam-di-lereng-selatan-gunung-slamet/' },
      { nama: 'Repositori UGM', url: 'https://etd.repository.ugm.ac.id/home/detail_pencarian_downloadfiles/753515' },
      { nama: 'Kumparan', url: 'https://kumparan.com/seputar-jateng/pancuran-pitu-baturaden-legenda-lokasi-harga-tiket-dan-rutenya-251SzVngsvi' },
    ],
  },
  {
    id: 'telaga-sunyi',
    kataLain: 'danau',
    type: 'wisata',
    title: 'Telaga Sunyi',
    subtitle: 'Desa Limpakuwus, Kecamatan Sumbang, sekitar 3 km dari Lokawisata Baturraden',
    description: `Telaga Sunyi adalah kolam alami berair biru jernih di antara dinding batu. Air terjun kecil mengisinya dari sisi atas.

Kolam ini dalam. Seorang pengunjung mencatat keterangan petugas bahwa kedalamannya mencapai lima meter. Tanyakan dulu ke petugas sebelum turun ke air, terutama kalau kamu membawa anak.`,
    funfact: '',
    images: [
      commons('telaga-sunyi', 'Kolam biru Telaga Sunyi dengan air terjun kecil, dilihat dari atas', 'Fajarbanyumas', 'CC BY-SA 4.0', 'Telaga Sunyi Baturraden.jpg'),
      commons('telaga-sunyi-sungai', 'Aliran sungai berbatu di sekitar Telaga Sunyi', 'Crisco 1492', 'CC BY-SA 4.0', 'Telaga Sunyi (stream), near Baturraden, Purwokerto 2015-03-23 02.jpg'),
    ],
    sumber: [
      { nama: 'Merdeka.com', url: 'https://www.merdeka.com/gaya/telaga-sunyi-danau-biru-tempat-bertapa-yang-jadi-wisata-kekinian.html' },
      { nama: 'Kumparan', url: 'https://kumparan.com/tisa-palupi/menyelami-indahnya-telaga-sunyi-1zcmWIM6una' },
    ],
  },
  {
    id: 'hutan-pinus-limpakuwus',
    type: 'wisata',
    title: 'Hutan Pinus Limpakuwus',
    subtitle: 'Desa Limpakuwus, Kecamatan Sumbang, sekitar 15 km dari Purwokerto',
    description: `Pohon pinus di hutan ini sudah berumur lebih dari 30 tahun. Lahannya milik Perhutani, sedangkan wisatanya dikelola warga Desa Limpakuwus sejak dibuka pada 15 Desember 2018.

Letaknya di lereng selatan Gunung Slamet, berbatasan dengan Kecamatan Baturraden. Kamu bisa berjalan santai di antara pohon atau menyewa area untuk berkemah.`,
    funfact: '',
    images: [
      commons('hutan-pinus-limpakuwus', 'Deretan pohon pinus di atas hamparan tanaman hijau di Limpakuwus', 'FatonyRoyhan', 'CC BY-SA 4.0', 'Hutan Pinus Limpakuwus .jpg'),
      commons('hutan-pinus-jalur', 'Jalan setapak di antara pohon pinus Limpakuwus', 'Fajarbanyumas', 'CC BY-SA 4.0', 'Hutanpinuslimpakuwus3.jpg'),
    ],
    sumber: [
      { nama: 'Mongabay Indonesia', url: 'https://www.mongabay.co.id/2019/06/09/menikmati-sejuknya-hutan-pinus-limpakuwus/' },
      { nama: 'Good News From Indonesia', url: 'https://www.goodnewsfromindonesia.id/indonesiana/wisata/hutan-pinus-limpakuwus-simfoni-kabut-pagi-dan-desir-angin-di-kaki-gunung-slamet' },
      { nama: 'Detik Jateng', url: 'https://www.detik.com/jateng/wisata/d-7422605/8-tempat-wisata-di-baturaden-banyumas-yang-cocok-untuk-healing' },
    ],
  },
  {
    id: 'menara-teratai',
    kataLain: 'menara teratai',
    type: 'wisata',
    title: 'Menara Pandang Teratai',
    subtitle: 'Jalan Bung Karno, Purwokerto',
    // Tingginya ditulis berbeda-beda: 117 meter di banyak media, 114 meter di sebagian lain.
    description: `Menara ini dibangun pada 2021 dan puncaknya berbentuk bunga teratai. Banyak media mencatat tingginya 117 meter.

Dari atas, Purwokerto terlihat ke segala arah. Pada malam hari kelopak teratainya menyala berwarna-warni.`,
    funfact: '',
    images: [
      { ...commons('menara-teratai', 'Menara Pandang Teratai menyala pada malam hari', 'Medelam', 'CC BY-SA 4.0', 'Menara Pandang Teratai Purwokerto (2026) 03.jpg'), position: 'object-top' },
      commons('purwokerto-malam', 'Lampu kota Purwokerto pada malam hari, dilihat dari ketinggian', 'Medelam', 'CC BY-SA 4.0', 'Skyline of Purwokerto at night (2026) 01.jpg'),
    ],
    sumber: [
      { nama: 'Good News From Indonesia', url: 'https://www.goodnewsfromindonesia.id/2022/11/01/berkunjung-ke-menara-pandang-teratai-purwokerto-ikon-baru-kota-satria-yang-lagi-hits' },
      { nama: 'iNews', url: 'https://www.inews.id/regional/jateng/4-tempat-wisata-di-purwokerto-yang-buka-di-hari-raya-idul-fitri/all' },
    ],
  },
  {
    id: 'kota-lama-banyumas',
    type: 'wisata',
    title: 'Kota Lama Banyumas',
    subtitle: 'Desa Sudagaran, Kecamatan Banyumas',
    description: `Sebelum Purwokerto menjadi ibu kota, pemerintahan Kabupaten Banyumas berpusat di sini. Perpindahannya terjadi pada 1937, setelah Kabupaten Banyumas dan Kabupaten Purwokerto digabung.

Kawasan ini ditata ulang pada 2023 dan dibuka kembali pada awal 2024. Di dalamnya ada bangunan cagar budaya, Masjid Agung Nur Sulaiman, dan Museum Wayang Banyumas. Kelenteng Boen Tek Bio berada di desa yang sama.`,
    funfact: '',
    // PERLU DIISI: siapa pemotret /kotalama.webp.
    images: [{ src: '/kotalama.webp', alt: 'Trotoar Kota Lama Banyumas dengan mural bertuliskan Banjoemas Kota Lama' }],
    sumber: [
      { nama: 'RRI Purwokerto', url: 'https://www.rri.co.id/wisata/565833/kota-lama-banyumas-destinasi-wisata-retro-yang-instagramable' },
      { nama: 'Telkom University', url: 'https://openlibrary.telkomuniversity.ac.id/pustaka/files/217143/jurnal_eproc/perancangan-identitas-visual-kota-lama-banyumas-sebagai-kawasan-pariwisata-budaya-dalam-bentuk-buku-karya-ilmiah.pdf' },
      { nama: 'Universitas Diponegoro', url: 'https://eprints2.undip.ac.id/33834/1/Abstrak%20Kania.pdf' },
    ],
  },
  {
    id: 'museum-wayang-banyumas',
    type: 'wisata',
    title: 'Museum Wayang Banyumas',
    subtitle: 'Jalan Budi Utomo No. 1, Kecamatan Banyumas, di kawasan Kota Lama',
    description: `Museum ini menyimpan wayang gagrag Banyumasan beserta gamelan dan calung yang mengiringinya. Bangunannya bergaya pendapa dengan tiang hijau, dan ada patung punakawan di halaman depan.

Gagasannya datang dari Soepardjo Roestam, Gubernur Jawa Tengah saat itu, bersama para sesepuh Banyumas. Museum dibangun pada 1982 dan diresmikan pada 31 Desember 1983.`,
    funfact: 'Nama lainnya, Sendang Mas, adalah singkatan dari Seni Pedalangan Banyumas.',
    images: [
      commons('museum-wayang-pendapa', 'Bagian depan Museum Wayang Banyumas dengan patung punakawan di sisi kiri', 'Medelam', 'CC BY-SA 4.0', 'Museum Wayang Banyumas (2026) 03.jpg'),
      commons('museum-wayang', 'Jalan masuk Museum Wayang Banyumas', 'Medelam', 'CC BY-SA 4.0', 'Museum Wayang Banyumas (2026) 01.jpg'),
    ],
    sumber: [
      { nama: 'Good News From Indonesia', url: 'https://www.goodnewsfromindonesia.id/2024/05/21/menelusuri-keindahan-wayang-di-museum-wayang-banyumas' },
      { nama: 'Indonesia Travel', url: 'https://www.indonesia.travel/cn-en/destination/java/central-java/the-museum-wayang-banyumas' },
    ],
  },
  {
    id: 'kelenteng-boen-tek-bio',
    kataLain: 'klenteng vihara tri dharma',
    type: 'wisata',
    title: 'Kelenteng Boen Tek Bio',
    subtitle: 'Desa Sudagaran, Kecamatan Banyumas, dekat Kota Lama',
    description: `Bangunan ini awalnya sekolah, Holland Chinese School. Sekitar Juni 1960 sebagian ruangannya mulai dipakai untuk sembahyang. Setelah sekolah itu tutup pada 1967, seluruhnya menjadi tempat ibadah. Nama Boen Tek Bio dipakai sejak 1993.

Umat Buddha, Khonghucu, dan Tao beribadah di sini. Pendapanya beratap limasan Jawa, dipadukan dengan ukiran naga dan bunga teratai. Ada juga altar Mbah Kuntjung, leluhur yang dihormati warga Banyumas. Kelenteng ini masih aktif, jadi mintalah izin sebelum memotret.`,
    funfact: '',
    images: [
      commons('kelenteng-boen-tek-bio', 'Gerbang merah Kelenteng Boen Tek Bio dengan sepasang naga emas di atapnya', 'Medelam', 'CC BY-SA 4.0', 'Kelenteng Boen Tek Bio Banyumas (2026) 02.jpg'),
      commons('kelenteng-boen-tek-bio-dalam', 'Halaman dalam Kelenteng Boen Tek Bio dengan pot-pot teratai', 'Medelam', 'CC BY-SA 4.0', 'Tampak Dalam Kelenteng Boen Tek Bio Banyumas (2026) 02.jpg'),
    ],
    sumber: [
      { nama: 'Jurnal Universitas Jenderal Soedirman', url: 'https://jos.unsoed.ac.id/index.php/changlun/article/download/16340/7404' },
      { nama: 'Repositori UIN Saizu', url: 'https://repository.uinsaizu.ac.id/23530/1/Fandy%20Amalludin_1717502013_new.pdf' },
    ],
  },
  {
    id: 'masjid-saka-tunggal',
    kataLain: 'mesjid cikakak baitussalam kera monyet aboge',
    type: 'wisata',
    title: 'Masjid Saka Tunggal',
    subtitle: 'Desa Cikakak, Kecamatan Wangon, sekitar 30 km di barat daya Purwokerto',
    description: `Saka tunggal berarti satu tiang. Atap ruang utama masjid ini bertumpu pada satu tiang kayu berukir di tengah ruangan. Di tiang itu tertulis angka 1288, yang banyak dibaca sebagai tahun Hijriah atau sekitar 1871 Masehi. Sebagian warga percaya umurnya jauh lebih tua.

Jemaahnya penganut Islam Aboge, yang menghitung hari besar dengan penanggalan Jawa. Kera ekor panjang hidup bebas di hutan sekitarnya, jadi simpan makanan dan barang kecil di dalam tas. Masjid ini masih dipakai beribadah. Kenakan pakaian yang sopan saat berkunjung.`,
    funfact: 'Warga menamainya Masjid Baitussalam pada 1976. Nama Saka Tunggal menyusul pada 1989 lewat aturan cagar budaya.',
    images: [
      commons('saka-tunggal-dalam', 'Tiang tunggal berukir di tengah ruang utama Masjid Saka Tunggal', 'Crisco 1492 dan David Iliff', 'domain publik', 'Interior of Saka Tunggal Mosque, Banyumas, 2015-03-22.jpg'),
      commons('saka-tunggal', 'Bangunan Masjid Saka Tunggal berdinding biru muda dengan atap bertumpuk', 'Crisco 1492', 'domain publik', 'Saka Tunggal Mosque (exterior, HDR), Banyumas Regency, 2015-03-22.jpg'),
      commons('saka-tunggal-kera', 'Seekor kera duduk di tembok sekitar Masjid Saka Tunggal', 'Crisco 1492', 'CC BY-SA 4.0', 'Unidentified macaque, Saka Tunggal Mosque, Purwokerto 2015-03-22 02.jpg'),
    ],
    sumber: [
      { nama: 'Detik Jateng', url: 'https://www.detik.com/jateng/berita/d-7237151/kisah-masjid-jemaah-aboge-banyumas-konon-berumur-7-abad' },
      { nama: 'Visit Jawa Tengah', url: 'https://visitjawatengah.jatengprov.go.id/en/destinations/saka-tunggal-mosque-and-monkey-park' },
      { nama: 'Indonesia Travel', url: 'https://www.indonesia.travel/id-id/muslim-friendly-travel/attraction/masjid-saka/' },
    ],
  },
  {
    id: 'alun-alun-purwokerto',
    kataLain: 'alun alun pendopo pendapa si panji air mancur',
    type: 'wisata',
    title: 'Alun-alun Purwokerto',
    subtitle: 'Pusat kota Purwokerto, di depan Pendapa Si Panji',
    description: `Lapangan rumput ini menjadi tempat warga berkumpul di tengah kota. Layar besarnya pernah dipakai untuk nonton bareng pertandingan tim nasional.

Di sisi alun-alun berdiri Pendapa Si Panji dari abad ke-18. Pendapa itu dulu berada di Kecamatan Banyumas, lalu dipindahkan ke Purwokerto ketika pusat pemerintahan kabupaten pindah pada 7 Januari 1937.`,
    funfact: 'Gamelan di Pendapa Si Panji dimainkan setiap Jumat Kliwon.',
    images: [
      commons('alun-alun-purwokerto', 'Tulisan Purwokerto dan bangku taman di tepi alun-alun', 'Alharomain354', 'CC BY-SA 4.0', 'Alun-Alun Purwokerto City.jpg'),
      commons('alun-alun-air-mancur', 'Air mancur alun-alun Purwokerto menyala biru dan ungu pada malam hari, difoto pada 2015', 'Crisco 1492', 'CC BY-SA 4.0', 'Fountains at Alun-Alun, Purwokerto, 2015-03-20 03.jpg'),
      commons('alun-alun-slamet', 'Alun-alun Purwokerto dengan Gunung Slamet di kejauhan', 'Tyo Satriany', 'CC BY-SA 4.0', 'Alun - Alun Purwokerto & Pendapa Si Panji dengan Latar belakang Gunung Slamet.jpg'),
    ],
    sumber: [
      { nama: 'RRI Voice of Indonesia', url: 'https://rri.co.id/index.php/en/art-and-culture/1998182/pendopo-si-panji-banyumas-heritage-alive' },
      { nama: 'Detik Jateng', url: 'https://www.detik.com/jateng/sepakbola/d-7956912/nobar-jepang-vs-indonesia-di-alun-alun-purwokerto' },
    ],
  },

  {
    id: 'mendoan',
    type: 'kuliner',
    title: 'Mendoan',
    subtitle: 'Tempe tipis berbalut tepung, sengaja digoreng setengah matang',
    description: `Namanya berasal dari kata mendo, bahasa Banyumasan untuk setengah matang. Tempenya dibuat khusus: tipis, lebar, dan dibungkus daun pisang. Lembaran itu dicelup ke adonan tepung berisi irisan daun bawang, lalu digoreng sebentar saja.

Hasilnya lentur, bukan renyah. Makan selagi hangat dengan cabai rawit atau sambal kecap.`,
    funfact: 'Mendoan ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2021.',
    images: [
      commons('mendoan', 'Mendoan dengan cabai rawit hijau di atas daun pisang', 'Hersy ardianty a', 'CC BY-SA 4.0', 'Mendoan.jpg'),
      commons('mendoan-kopi', 'Sepiring mendoan dengan cabai rawit dan segelas kopi tubruk', 'Hersy ardianty a', 'CC BY-SA 4.0', 'Menikmati mendoan di musim hujan.jpg'),
    ],
    sumber: [
      { nama: 'KPKNL Purwokerto', url: 'https://www.djkn.kemenkeu.go.id/kpknl-purwokerto/baca-artikel/15275/Peran-Mendoan-Sebagai-Kearifan-Lokal-Dalam-Perekonomian-Kabupaten-Banyumas.html' },
      { nama: 'Kompas TV', url: 'https://www.kompas.tv/regional/227042/mendoan-jadi-warisan-budaya-takbenda-2021?page=all' },
    ],
  },
  {
    id: 'sroto-sokaraja',
    kataLain: 'soto',
    type: 'kuliner',
    title: 'Sroto Sokaraja',
    subtitle: 'Soto dengan ketupat dan sambal kacang',
    description: `Orang Banyumas menyebut soto dengan sroto. Versi Sokaraja memakai potongan ketupat, bukan nasi, dengan isi daging sapi atau ayam, tauge, dan daun bawang.

Pembeda utamanya sambal kacang. Setelah diaduk, kuahnya menjadi lebih kental dan gurih. Kerupuk warna-warni di atasnya dibiarkan melunak di dalam kuah.`,
    funfact: '',
    images: [
      commons('sroto-sokaraja', 'Semangkuk sroto Sokaraja dengan kerupuk merah muda dan hijau', 'Gunawan Kartapranata', 'CC BY-SA 3.0', 'Sroto Sokaraja.JPG'),
      commons('sroto-sokaraja-mangkuk', 'Sroto Sokaraja dari dekat, dengan suwiran daging, sambal kacang, dan kerupuk', 'Midori', 'CC BY-SA 3.0', 'Soto Sokaraja.jpg'),
    ],
    sumber: [
      { nama: 'RRI', url: 'https://rri.co.id/kuliner/1762641/mengenal-soto-sokaraja-cita-rasa-khas-banyumas' },
      { nama: 'Terminal Mojok', url: 'https://mojok.co/terminal/sroto-sokaraja-soto-khas-banyumas-yang-bikin-orang-bingung-saat-pertama-kali-mencicipi/' },
    ],
  },
  {
    id: 'gethuk-goreng',
    kataLain: 'getuk',
    type: 'kuliner',
    title: 'Gethuk goreng Sokaraja',
    subtitle: 'Olahan singkong dan gula jawa, digoreng sampai kulitnya cokelat',
    description: `Pada 1918, Sanpirngad berjualan nasi rames di Sokaraja, dengan gethuk basah sebagai pelengkap. Gethuk yang tidak habis ia goreng supaya tidak terbuang. Gethuk goreng itu ternyata laris.

Usahanya diteruskan sang menantu, Haji Tohirin. Sekarang toko gethuk goreng berjajar di sepanjang jalan utama Sokaraja, dan gethuknya biasa dibawa pulang sebagai oleh-oleh.`,
    funfact: '',
    images: [
      commons('getuk-goreng', 'Gethuk goreng Sokaraja di atas tampah bambu', 'Midori', 'CC BY-SA 3.0', 'Getuk goreng Sokaraja.jpg'),
      commons('getuk-goreng-besek', 'Gethuk goreng gula jawa di dalam besek bambu', 'Andowardhana', 'CC BY-SA 4.0', 'Getuk goreng gula jawa.jpg'),
    ],
    sumber: [
      { nama: 'Visit Jawa Tengah', url: 'https://visitjawatengah.jatengprov.go.id/en/article/fried-getuk-a-legendary-dish-from-sokaraja' },
      { nama: 'Good News From Indonesia', url: 'https://www.goodnewsfromindonesia.id/ragam/serba-serbi/getuk-goreng-dan-kisahnya-di-sokaraja' },
    ],
  },
  {
    id: 'nopia-mino',
    type: 'kuliner',
    title: 'Nopia dan mino',
    subtitle: 'Kue kering isi gula merah dari gentong tanah liat',
    description: `Nopia dibuat dari adonan tepung terigu berisi gula merah. Adonan mentahnya ditempelkan dengan tangan ke dinding dalam gentong tanah liat yang sudah dipanaskan, lalu dibiarkan matang di sana.

Mino adalah singkatan dari mini nopia. Rasanya sama, hanya ukurannya lebih kecil. Kamu bisa melihat pembuatannya di Kampoeng Nopia Mino, Desa Pekunden, Kecamatan Banyumas.`,
    funfact: '',
    // PERLU DIISI: foto nopia. Belum ada foto berlisensi bebas yang ditemukan.
    images: [],
    sumber: [
      { nama: 'Terminal Mojok', url: 'https://mojok.co/terminal/nopia-makanan-khas-banyumas-yang-selama-ini-dianaktirikan/' },
      { nama: 'Visit Jawa Tengah', url: 'https://visitjawatengah.jatengprov.go.id/en/article/take-a-peek-at-the-production-of-nopia-banyumas-in-pekunden-village' },
    ],
  },

  {
    id: 'lengger',
    type: 'budaya',
    title: 'Lengger Banyumasan',
    subtitle: 'Tari rakyat yang berawal dari syukuran panen',
    description: `Lengger dulu dipentaskan dalam upacara baritan, yaitu syukuran warga setelah panen. Penarinya menari sambil menyanyi, diiringi calung, gamelan dari bambu.

Pada awalnya semua penari lengger adalah laki-laki yang berdandan sebagai perempuan. Mereka disebut lengger lanang. Kelompok lengger lanang masih pentas di Banyumas sampai sekarang, berdampingan dengan penari perempuan.`,
    funfact: '',
    images: [
      commons('lengger', 'Lima penari lengger lanang mengayunkan selendang di panggung malam', 'Riza Arif Nur Saputra 26', 'CC BY-SA 4.0', 'Lenggak- Lenggok Penari Lengger.jpg'),
      { ...commons('lengger-lanang', 'Penari lengger lanang Otniel Tasman menari sambil menyanyi', 'Riza Arif Nur Saputra', 'CC BY-SA 4.0', 'Penari Lengger Lanang.jpg'), position: 'object-top' },
      commons('lengger-langgengsari', 'Kelompok Lengger Lanang Langgengsari dari Baturraden menari bersama', 'Riza Arif Nur Saputra', 'CC BY-SA 4.0', 'Lengger Lanang Langgengsari.jpg'),
    ],
    sumber: [
      { nama: 'Universitas Gadjah Mada', url: 'https://ugm.ac.id/id/berita/21549-mahasiswa-ugm-teliti-tari-lengger-lanang' },
      { nama: 'Jurnal Imaji UNY', url: 'https://journal.uny.ac.id/index.php/imaji/article/download/6658/5718' },
    ],
  },
  {
    id: 'ebeg',
    kataLain: 'jaran kepang jathilan kuda lumping',
    type: 'budaya',
    title: 'Ebeg',
    subtitle: 'Kuda kepang khas Banyumas',
    description: `Penari ebeg menunggang kuda dari anyaman bambu dan bergerak seperti pasukan yang berlatih perang. Gamelan mengiringi gerakan mereka.

Dalam sebagian pertunjukan ada babak ketika penari kesurupan. Kesenian sejenis dikenal sebagai kuda lumping atau jathilan di daerah lain.`,
    funfact: 'Pada 2021 tercatat sekitar 500 kelompok ebeg di Banyumas, dan sekitar 257 di antaranya aktif.',
    images: [
      commons('ebeg', 'Penari ebeg berbaju merah dan jingga duduk bersama kuda kepangnya di depan penonton', 'Riza Arif Nur Saputra 26', 'CC BY-SA 4.0', 'Ebeg Banyumasan.jpg'),
    ],
    sumber: [
      { nama: 'UIN Saizu Purwokerto', url: 'https://proceedings.uinsaizu.ac.id/index.php/kampelmas/article/download/1520/1317/3546' },
      { nama: 'Pemprov Jawa Tengah', url: 'https://jatengprov.go.id/beritadaerah/bupati-banyumas-ikut-ngebeg-saat-festival-ebeg/' },
    ],
  },
  {
    id: 'calung',
    type: 'budaya',
    title: 'Calung Banyumasan',
    subtitle: 'Gamelan yang dibuat dari bambu',
    description: `Kalau gamelan pada umumnya berbahan logam, calung memakai bambu wulung, bambu berkulit ungu kehitaman. Tabung bambunya dipotong dengan panjang berbeda supaya menghasilkan nada yang berbeda.

Calung paling sering terdengar bersama lengger. Karena itu orang juga menyebut pertunjukannya lengger calung.`,
    funfact: '',
    images: [
      commons('calung', 'Alat musik bambu lima belas nada dari seperangkat calung, koleksi Tropenmuseum', 'Tropenmuseum', 'CC BY-SA 3.0', 'COLLECTIE TROPENMUSEUM Xylofoon van bamboe met vijftien toetsen onderdeel van tjalung-ensemble TMnr 1029-11a.jpg'),
    ],
    sumber: [
      { nama: 'Ensiklopedia Stekom', url: 'https://p2k.stekom.ac.id/ensiklopedia/Lengger' },
      { nama: 'Jurnal UNY', url: 'https://core.ac.uk/download/11062052.pdf' },
    ],
  },
  {
    id: 'begalan',
    type: 'budaya',
    title: 'Begalan',
    subtitle: 'Nasihat pernikahan lewat adegan pembegalan',
    description: `Dalam begalan, dua pemain berpura-pura mengadang rombongan pengantin pria. Salah satunya memikul brenong kepang, yaitu pikulan berisi alat dapur seperti kukusan, siwur, dan tampah.

Keduanya lalu berdebat jenaka sambil menjelaskan arti setiap alat. Dari situlah nasihat tentang rumah tangga disampaikan kepada kedua mempelai dan para tamu.`,
    funfact: '',
    // PERLU DIISI: foto begalan. Belum ada foto berlisensi bebas yang ditemukan.
    images: [],
    sumber: [
      { nama: 'KPKNL Purwokerto', url: 'https://www.djkn.kemenkeu.go.id/kpknl-purwokerto/baca-artikel/14341/Begalan-Tradisi-Pernikahan-Rakyat-Banyumas.html' },
      { nama: 'Jurnal Karmawibangga', url: 'https://journal.upy.ac.id/index.php/karmawibangga/article/download/10612/5607/42955' },
    ],
  },
  {
    id: 'wayang-gagrag-banyumasan',
    type: 'budaya',
    title: 'Wayang kulit gagrag Banyumasan',
    subtitle: 'Wayang dengan dialog ngapak dan tokoh Bawor',
    description: `Gagrag berarti gaya. Wayang kulit gaya Banyumas memakai dialek ngapak, dengan dialog yang lugas dan banyak humor rakyat.

Tokohnya yang paling dikenal adalah Bawor, punakawan yang di daerah lain bernama Bagong. Dalam lakon Bawor Dadi Ratu, tokoh rakyat ini bahkan naik takhta menjadi raja.`,
    funfact: '',
    images: [
      commons('wayang', 'Pertunjukan wayang ruwatan siang hari dengan para penabuh gamelan', 'Mahadarma', 'CC BY-SA 4.0', 'Wayang Ruwatan.jpg'),
    ],
    sumber: [
      { nama: 'Pemprov Jawa Tengah', url: 'https://jatengprov.go.id/beritadaerah/dialek-gagrag-banyumasan-dalam-wayang-kulit/' },
      { nama: 'Tirto', url: 'https://tirto.id/jadwal-wayang-kulit-eko-suwaryo-mei-2026-hvuc' },
      { nama: 'Jurnal Ilmu Budaya Unilak', url: 'https://journal.unilak.ac.id/index.php/jib/article/download/19491/6373' },
    ],
  },
  {
    id: 'batik-banyumasan',
    type: 'budaya',
    title: 'Batik Banyumasan',
    subtitle: 'Motif tumbuhan dengan warna sogan dan hitam',
    description: `Batik Banyumas mudah dikenali dari warnanya yang gelap: cokelat sogan dan hitam. Motifnya diambil dari tumbuhan dan hewan di sekitar rumah, dan bentuknya gampang dihubungkan dengan namanya.

Lumbon menggambarkan daun talas, Pring Sedapur menggambarkan serumpun bambu, dan Jahe Srimpang menggambarkan rimpang jahe.`,
    funfact: 'Pola daun yang kamu lihat di berbagai halaman situs ini diambil dari motif Lumbon.',
    images: [
      commons('pembatik', 'Seorang perempuan membatik kain biru di ruang kerja batik di Banyumas', 'Diyah Restiyati', 'CC BY-SA 4.0', 'Pembatik di Banyumas.jpg'),
    ],
    sumber: [
      { nama: 'Jurnal Imajinasi Unnes', url: 'https://journal.unnes.ac.id/nju/imajinasi/article/download/8851/5800' },
      { nama: 'Good News From Indonesia', url: 'https://www.goodnewsfromindonesia.id/2026/07/29/mengenal-motif-batik-banyumas-menelusuri-asal-usul-dan-menggali-makna-filosofinya' },
    ],
  },
]
