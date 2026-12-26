"use client";

import KategoriPage from "../components/KategoriPage";
import "./kuliner.css";

const hero = {
  image: "/Mendoan.webp",
  lines: ["Rasakan cita rasa autentik,", "jelajahi kelezatan kuliner khas yang memanjakan lidah"],
};

export default function KulinerPage() {
  return <KategoriPage type="kuliner" label="Kuliner" hero={hero} />;
}
