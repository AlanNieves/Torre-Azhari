"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function NaraAcabadosSection() {
  return (
    <section className="bg-[#1e1e1e] py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Top Text */}
        <div className="mb-16 flex items-start justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-3xl leading-relaxed text-white lg:text-4xl xl:text-5xl">
              Espacios pensados para vivir con amplitud, diseño y confort.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src="/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_027.jpg.jpg"
                alt="Torre Nara entorno"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 font-serif text-5xl font-light text-white lg:text-6xl">
              Acabados de alto nivel
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-white/70 lg:text-xl">
              Materiales que se sienten y se notan
            </p>

            <p className="text-base leading-relaxed text-white/60 lg:text-lg">
              Cada departamento integra acabados seleccionados por su durabilidad,
              estética y calidad. Pisos de porcelanato de gran formato, carpintería
              fina, herrería de diseño y detalles que elevan el estándar de lo que
              significa vivir en un desarrollo de primera.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
