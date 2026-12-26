"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const WAVES = [
  { name: "left", from: { x: -20 } },
  { name: "right", from: { x: 20 } },
  { name: "bottom", from: { y: 20 } },
];

// The map with five numbered places. Hovering a number highlights its card.
export default function PetaRekomendasi({ title, subtitle, intro, sectionTitle, places, closingTitle, closing }) {
  const [activeCard, setActiveCard] = useState(null);
  const reveal = (from, delay, duration = 0.6) => ({
    initial: { opacity: 0, ...from },
    whileInView: { opacity: 1, x: 0, y: 0, scale: 1 },
    transition: { duration, delay },
    viewport: { once: false },
  });

  return (
    <motion.section
      className="map-wrapper bg-gray-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, margin: "-100px" }}
    >
      <div className="map-container-wrapper">
        <motion.div className="map-header" {...reveal({ y: 30 }, 0.2)}>
          <h1>{title}</h1>
          <h2>{subtitle}</h2>
        </motion.div>
        <motion.div
          className="map-divider"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false }}
        ></motion.div>
        <motion.div className="map-intro-text" {...reveal({ y: 20 }, 0.5)}>
          <p>{intro}</p>
        </motion.div>
        <motion.h2 className="map-section-title" {...reveal({ scale: 0.9 }, 0.6)}>
          {sectionTitle}
        </motion.h2>

        <div className="map-section">
          <motion.div className="map-container" style={{ backgroundImage: "url('/peta.webp')" }} {...reveal({ scale: 0.95 }, 0.7, 0.8)}>
            <motion.div className="capital-marker" title="Banyumas Regency" {...reveal({ scale: 0 }, 1, 0.5)}></motion.div>
            {places.map((place, i) => (
              <motion.div
                key={place.name}
                className={`map-marker marker-${i + 1}`}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
                whileHover={{ scale: 1.2 }}
                {...reveal({ scale: 0 }, 1.1 + i * 0.1, 0.4)}
              >
                {i + 1}
              </motion.div>
            ))}
            {WAVES.map((wave, i) => (
              <motion.svg
                key={wave.name}
                className={`wave-decoration wave-${wave.name}`}
                width="60"
                height="30"
                viewBox="0 0 60 30"
                {...reveal(wave.from, 1.6 + i * 0.1)}
              >
                <path d="M0,15 Q15,5 30,15 T60,15" stroke="#fff" fill="none" strokeWidth="2" />
              </motion.svg>
            ))}
          </motion.div>

          <div className="info-cards-container">
            {places.map((place, i) => (
              <motion.div
                key={place.name}
                className={`info-card card-${i + 1} ${activeCard === i ? "active" : ""}`}
                {...reveal(i === 4 ? { y: 30 } : { x: i % 2 ? 30 : -30 }, 1.9 + i * 0.1, 0.5)}
              >
                <div className="info-card-number" data-number={i + 1}>{i + 1}</div>
                <h3>{place.name}</h3>
                <p>{place.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div className="description-container" {...reveal({ y: 30 }, 0.3, 0.8)}>
        <div className="description-divider"></div>
        <h2 className="description-title">{closingTitle}</h2>
        <p className="description-text">{closing}</p>
      </motion.div>
    </motion.section>
  );
}
