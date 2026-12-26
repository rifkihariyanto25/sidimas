"use client";

import KategoriPage from "../components/KategoriPage";
import "./wisata.css";

const hero = {
  image: "/pemandangan.webp",
  lines: ["Nikmati pengalaman tak terlupakan,", "jelajahi setiap keindahan yang memanjakan mata"],
};

const peta = {
  title: <>Eksplor Berbagai Wisata <span className="highlight">Banyumas</span>,</>,
  subtitle: "Curug dan Keindahan Lainnya",
  intro: "Banyumas menyimpan pesona alam dan budaya yang memikat hati. Dari deretan air terjun yang menyegarkan hingga panorama hijau yang menenangkan, setiap sudut menawarkan pengalaman wisata yang unik. Nikmati keindahan alamnya, jelajahi kawasan alam yang masih asri, dan temukan berbagai destinasi menarik lainnya mulai dari wisata keluarga, petualangan alam, hingga tempat-tempat bersejarah yang sarat cerita.",
  sectionTitle: "Rekomendasi Wisata",
  places: [
    { name: "Baturraden", text: "Destinasi wisata alam di kaki Gunung Slamet yang menawarkan kesejukan dan keindahan alam." },
    { name: "Manggala Ranch", text: "Air terjun eksotis yang tersembunyi di tengah hutan dengan keindahan alam yang memukau" },
    { name: "Menara Teratai", text: "Danau tenang dengan suasana damai dan pemandangan asri yang menyejukkan hati" },
    { name: "Cafe Serayu", text: "Pusat kota dengan berbagai destinasi wisata menarik dan kuliner khas yang wajib dicoba" },
    { name: "Kota Tua", text: "Kota kecil dengan wisata alam yang mempesona dan udara sejuk pegunungan" },
  ],
  closingTitle: "Kunjungi Setiap Destinasi di Banyumas",
  closing: "Mulai dari kesejukan pegunungan Baturraden, kejernihan air terjun alami, hingga keunikan tradisi dan kuliner lokal yang menggugah selera. Tak hanya keindahan alamnya, keramahan masyarakat dan kekayaan budaya yang masih terjaga menjadikan Banyumas tempat yang istimewa untuk dijelajahi. Baik untuk liburan keluarga, petualangan alam, maupun wisata sejarah, Banyumas selalu punya cerita menarik di setiap perjalanannya.",
};

export default function WisataPage() {
  return <KategoriPage type="wisata" label="Wisata" hero={hero} peta={peta} />;
}
