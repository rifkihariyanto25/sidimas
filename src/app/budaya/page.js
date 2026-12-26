"use client";

import KategoriPage from "../components/KategoriPage";
import "../wisata/wisata.css";
import "./budaya.css";
import "./new-layout.css";

const hero = {
  image: "/jaranan.webp",
  lines: ["Lestarikan warisan leluhur,", "jelajahi kekayaan budaya yang menginspirasi"],
};

const peta = {
  title: <>Eksplor Kekayaan Budaya <span className="highlight">Banyumas</span>,</>,
  subtitle: "Tradisi dan Warisan yang Memukau",
  intro: "Banyumas kaya akan warisan budaya yang unik dan memikat. Dari seni tari tradisional yang anggun hingga kerajinan tangan yang penuh makna, setiap aspek budaya menawarkan cerita dan filosofi mendalam. Jelajahi kesenian lokal yang masih lestari, kenali tradisi yang diwariskan turun-temurun, serta rasakan keramahan masyarakat yang menjaga nilai-nilai budaya dengan penuh kebanggaan.",
  sectionTitle: "Rekomendasi Budaya",
  places: [
    { name: "Lengger Banyumasan", text: "Tarian tradisional khas Banyumas yang memadukan gerakan anggun dengan iringan gamelan yang merdu." },
    { name: "Calung Banyumasan", text: "Alat musik bambu tradisional yang menghasilkan nada-nada merdu khas Banyumas." },
    { name: "Begalan", text: "Tradisi penyambutan pengantin dengan pertunjukan seni dan filosofi kehidupan yang mendalam." },
    { name: "Ebeg Banyumasan", text: "Kesenian kuda lumping yang menampilkan tarian energik dengan unsur mistis dan spiritual." },
    { name: "Wayang Kulit Gagrag Banyumasan", text: "Pertunjukan wayang kulit dengan gaya khas Banyumas yang sarat nilai filosofis." },
  ],
  closingTitle: "Lestarikan Budaya Banyumas",
  closing: "Mulai dari kesenian tradisional yang memukau, filosofi hidup yang mendalam, hingga ritual adat yang penuh makna. Setiap aspek budaya Banyumas mencerminkan kearifan lokal yang diwariskan turun-temurun. Keunikan dialek ngapak, keramahan masyarakat, dan nilai-nilai gotong royong menjadikan Banyumas tempat yang istimewa untuk mengenal Indonesia lebih dalam. Mari bersama melestarikan dan menghargai warisan budaya yang tak ternilai ini.",
};

export default function BudayaPage() {
  return <KategoriPage type="budaya" label="Budaya" hero={hero} peta={peta} />;
}
