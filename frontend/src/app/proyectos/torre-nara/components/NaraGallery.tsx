"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const entornoImages = [
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_027.jpg.jpg", alt: "Torre Nara - entorno 1" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_028.jpg.jpg", alt: "Torre Nara - entorno 2" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_029.jpg.jpg", alt: "Torre Nara - entorno 3" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_030.jpg.jpg", alt: "Torre Nara - entorno 4" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_031.jpg.jpg", alt: "Torre Nara - entorno 5" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_032.jpg.jpg", alt: "Torre Nara - entorno 6" },
  { src: "/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_033.jpg.jpg", alt: "Torre Nara - entorno 7" },
];

const fachadasImages = [
  { src: "/images/TorreNara/Fachadas WEBP/Norte.jpg.jpg", alt: "Fachada Norte" },
  { src: "/images/TorreNara/Fachadas WEBP/Norte(1).jpg.jpg", alt: "Fachada Norte - vista 2" },
  { src: "/images/TorreNara/Fachadas WEBP/Oriente.jpg.jpg", alt: "Fachada Oriente" },
  { src: "/images/TorreNara/Fachadas WEBP/Oriente(1).jpg.jpg", alt: "Fachada Oriente - vista 2" },
  { src: "/images/TorreNara/Fachadas WEBP/Poniente.jpg.jpg", alt: "Fachada Poniente" },
  { src: "/images/TorreNara/Fachadas WEBP/Poniente(1).jpg.jpg", alt: "Fachada Poniente - vista 2" },
  { src: "/images/TorreNara/Fachadas WEBP/Sur.jpg.jpg", alt: "Fachada Sur" },
  { src: "/images/TorreNara/Fachadas WEBP/Sur(1).jpg.jpg", alt: "Fachada Sur - vista 2" },
];

export default function NaraGallery() {
  const [activeTab, setActiveTab] = useState<"fachadas" | "entorno">("fachadas");
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = useMemo(
    () => (activeTab === "fachadas" ? fachadasImages : entornoImages),
    [activeTab]
  );

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const switchTab = (tab: "fachadas" | "entorno") => {
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  // Show only first 6 images in grid (3 cols x 2 rows)
  const gridImages = images.slice(0, 6);

  return (
    <section id="galeria" className="bg-[#1e1e1e] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Galería Torre Nara
            </p>
            <h2 className="mt-2 text-3xl font-serif font-light text-white lg:text-4xl">
              Explora fachadas y entorno
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/70">
              Descubre la arquitectura desde todas las orientaciones y el contexto urbano que rodea el proyecto.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white/10 p-1">
            <button
              onClick={() => switchTab("fachadas")}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase transition-all ${
                activeTab === "fachadas"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Fachadas
            </button>
            <button
              onClick={() => switchTab("entorno")}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase transition-all ${
                activeTab === "entorno"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Entorno
            </button>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-white/60">{images.length} imágenes</p>
          <div className="flex items-center gap-2">
            <button
              onClick={goToPrevious}
              aria-label="Imagen anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all hover:border-white/40 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              aria-label="Imagen siguiente"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all hover:border-white/40 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden gap-4 lg:grid lg:grid-cols-3">
          {gridImages.map((img, index) => (
            <motion.div
              key={`${activeTab}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                quality={80}
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="relative lg:hidden">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${currentIndex}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="relative h-full w-full"
              >
                <Image
                  src={images[currentIndex].src}
                  alt={images[currentIndex].alt}
                  fill
                  className="object-cover"
                  quality={80}
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ver imagen ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-6 bg-white"
                    : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
