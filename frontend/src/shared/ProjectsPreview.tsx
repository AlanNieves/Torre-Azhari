"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin } from "lucide-react";

const PROJECTS = [
  {
    id: "torre-nara",
    title: "Torre Nara",
    location: "Aguascalientes, México.",
    description: "Desarrollo residencial vertical con arquitectura de vanguardia y acabados de alto nivel en una de las zonas de mayor crecimiento de la ciudad.",
    image: "/images/TorreNara/Fachadas WEBP/Norte.jpg.jpg",
    link: "/proyectos/torre-nara",
    linkText: "Conocer proyecto",
  },
];

export default function ProjectsPreview() {
  return (
    <section className="bg-[#1e1e1e] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-serif text-4xl font-light text-white lg:text-5xl">
            Nuestros proyectos
          </h2>
        </motion.div>

        {/* Projects */}
        <div className="grid gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={project.link}
                className="group block relative grid overflow-hidden rounded-2xl bg-[#252525] lg:grid-cols-2 transition-all duration-300 hover:bg-[#2a2a2a] hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <h3 className="mb-3 font-serif text-3xl font-light text-white lg:text-4xl transition-colors group-hover:text-white/90">
                    {project.title}
                  </h3>
                  <div className="mb-4 flex items-center gap-2 text-sm text-white/60 transition-colors group-hover:text-white/70">
                    <MapPin size={16} />
                    <span>{project.location}</span>
                  </div>
                  <p className="mb-8 text-base leading-relaxed text-white/70 transition-colors group-hover:text-white/80">
                    {project.description}
                  </p>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-white bg-white px-8 py-3.5 text-sm font-semibold text-[#1e1e1e] transition-all group-hover:bg-transparent group-hover:text-white">
                    {project.linkText}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

