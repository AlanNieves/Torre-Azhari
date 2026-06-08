// src/app/proyectos/torre-nara/page.tsx

import type { Metadata } from "next";
import TorreNaraHero from "./components/TorreNaraHero";
import NaraAcabadosSection from "./components/NaraAcabadosSection";
import NaraEficienciaSection from "./components/NaraEficienciaSection";
import NaraGallery from "./components/NaraGallery";
import LeadForm from "@/shared/LeadForm";

export const metadata: Metadata = {
  title: "Torre Nara | Azhari Desarrollos",
  description:
    "Torre Nara: Desarrollo residencial vertical de alto nivel en Aguascalientes. Arquitectura contemporánea, acabados de primera y ubicación estratégica.",
  alternates: {
    canonical: "/proyectos/torre-nara",
  },
  openGraph: {
    title: "Torre Nara | Azhari Desarrollos",
    description:
      "Desarrollo residencial vertical con arquitectura de vanguardia, acabados premium y ubicación estratégica en Aguascalientes.",
    url: "/proyectos/torre-nara",
  },
};

export default function TorreNaraPage() {
  return (
    <main className="bg-[#1e1e1e]">
      <TorreNaraHero />
      <NaraAcabadosSection />
      <NaraEficienciaSection />
      <NaraGallery />
      <LeadForm />
    </main>
  );
}
