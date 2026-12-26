"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PetaRekomendasi from "./PetaRekomendasi";
import { supabase } from "@/lib/supabase";
import { toItem } from "@/lib/konten";

function KontenSection({ type, item, index, sectionsRef }) {
  const sectionRef = useRef(null);
  const diamondRef = useRef(null);
  const sliderRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    if (!item.sliderImages || item.sliderImages.length === 0) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % item.sliderImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [item.sliderImages]);

  useEffect(() => {
    if (!sliderRef.current) return;
    const slideWidth = sliderRef.current.offsetWidth;
    sliderRef.current.scrollTo({
      left: activeSlide * slideWidth,
      behavior: "smooth",
    });
  }, [activeSlide]);

  const handleMouseDown = (e) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (!sliderRef.current) return;
    const slideWidth = sliderRef.current.offsetWidth;
    const newIndex = Math.round(sliderRef.current.scrollLeft / slideWidth);
    setActiveSlide(newIndex);
  };

  return (
    <motion.section
      ref={(el) => {
        sectionsRef.current[index] = el;
        sectionRef.current = el;
      }}
      className={`${type}-section-new`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className={`${type}-container`}>
        {/* Header: Number + Title */}
        <motion.div
          className={`${type}-header`}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className={`${type}-number`}>#{item.number}</h3>
          <h2 className={`${type}-title`}>
            Eksplor{" "}
            <span className={`${type}-title-highlight`}>{item.title}</span>:
          </h2>
          <p className={`${type}-subtitle`}>{item.subtitle}</p>
        </motion.div>

        {/* Ayana-Style Image Slider */}
        {item.sliderImages && item.sliderImages.length > 0 && (
          <motion.div
            className={`${type}-slider-wrapper`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div
              className={`${type}-slider-container`}
              ref={sliderRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{ cursor: isDragging ? "grabbing" : "grab" }}
            >
              <div className={`${type}-slider-track`}>
                {item.sliderImages.map((img, imgIdx) => (
                  <div
                    key={imgIdx}
                    className={`${type}-slider-slide ${
                      activeSlide === imgIdx ? "active" : ""
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${item.title} slider ${imgIdx + 1}`}
                      draggable="false"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Dots */}
            <div className={`${type}-slider-dots`}>
              {item.sliderImages.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  className={`${type}-slider-dot ${
                    activeSlide === dotIdx ? "active" : ""
                  }`}
                  onClick={() => setActiveSlide(dotIdx)}
                  aria-label={`Slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            {/* Custom Cursor for Slider */}
            <div className={`${type}-slider-cursor`}>
              <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 0L64 31.0588V32.9412L0 3.76471L1 0Z"></path>
                <path d="M1 64L64 32.9412V31.0588L0 60.2353L1 64Z"></path>
              </svg>
            </div>
          </motion.div>
        )}

        {/* Content Section: Diamond + Description */}
        <motion.div
          className={`${type}-content-section`}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Dashed Line Decoration (Horizontal - atas) */}
          <div className="dashed-line-decoration-horizontal"></div>

          {/* Dashed Line Decoration (Vertical - kiri) */}
          <div className="dashed-line-decoration-vertical"></div>

          {/* Description Text (Kiri) */}
          <motion.div
            className="content-description"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p>{item.description}</p>
          </motion.div>

          {/* Diamond Shape Image (Kanan Bawah) */}
          <motion.div
            className="content-diamond-image"
            ref={diamondRef}
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.4 }}
          >
            <div className="diamond-shape">
              <img
                src={item.images.diamond}
                alt={`${item.title} diamond`}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className={`${type}-cta`}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {/* CTA Image */}
          <motion.div
            className="cta-image"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img src={item.images.cta} alt={`${item.title} CTA`} />
          </motion.div>

          {/* CTA Content */}
          <div className="cta-content">
            <h4 className="cta-title">{item.ctaTitle}</h4>
            <p className="cta-description">{item.ctaDescription}</p>
          </div>

          {/* CTA Button */}
          {/* <motion.a
            href={item.link}
            className="cta-button"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="cta-icon">◉</span>
            <span>{item.ctaButton}</span>
          </motion.a> */}
        </motion.div>

        {/* Bottom Border Line */}
        <div className={`${type}-divider`}></div>
      </div>
    </motion.section>
  );
}

export default function KategoriPage({ type, label, hero, peta }) {
  const sectionsRef = useRef([]);
  const wrapperRef = useRef(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [showDots, setShowDots] = useState(false);
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    supabase
      .from(`konten_${type}`)
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          console.error(`Error fetching ${type}:`, error.message);
          setStatus("error");
          return;
        }
        setItems(data.map(toItem));
        setStatus("ready");
      });
  }, [type]);

  useEffect(() => {
    const active = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = sectionsRef.current.indexOf(entry.target);
          if (entry.isIntersecting && index !== -1) setCurrentSection(index);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    const dots = new IntersectionObserver(([entry]) => setShowDots(entry.isIntersecting), {
      threshold: 0.01,
    });

    sectionsRef.current.forEach((section) => section && active.observe(section));
    if (wrapperRef.current) dots.observe(wrapperRef.current);

    return () => {
      active.disconnect();
      dots.disconnect();
    };
  }, [items.length]);

  const message = {
    loading: `Memuat ${label} Banyumas...`,
    error: `Data ${label.toLowerCase()} gagal dimuat. Muat ulang halaman ini.`,
    ready: items.length === 0 ? `Belum ada data ${label.toLowerCase()}.` : "",
  }[status];

  return (
    <>
      <Navbar />
      <main className={`${type}-page`}>
        <section
          className="hero-slide h-screen flex items-center justify-start relative text-white bg-cover bg-center"
          style={{ backgroundImage: `url('${hero.image}')` }}
        >
          <div className="absolute inset-0 bg-black/25"></div>
          <div className="hero-content relative z-10 px-6 md:px-16 lg:px-24 max-w-3xl text-left">
            <p className="text-sm md:text-base italic mb-0.5 font-light tracking-wide">{hero.lines[0]}</p>
            <p className="text-sm md:text-base italic mb-6 font-light tracking-wide">{hero.lines[1]}</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">{label} Banyumas.</h1>
          </div>
        </section>

        {peta && <PetaRekomendasi {...peta} />}

        <section className={`ayana-${type}-wrapper bg-white`} ref={wrapperRef}>
          <AnimatePresence>
            {items.length > 0 && showDots && (
              <motion.div
                className="ayana-dots-nav"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    className={`ayana-dot ${currentSection === i ? "active" : ""}`}
                    onClick={() => sectionsRef.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    aria-label={`Ke bagian ${i + 1}`}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {message && (
            <p role="status" style={{ padding: "6rem 2rem", textAlign: "center", color: "#555" }}>
              {message}
            </p>
          )}

          {items.map((item, index) => (
            <KontenSection key={item.id} type={type} item={item} index={index} sectionsRef={sectionsRef} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
