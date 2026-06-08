// src/app/proyectos/torre-azhari/[modelo]/page.tsx

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AZHARI_MODELS, getModelBySlug } from "../_lib/models";
import ModelHero from "./components/ModelHero";
import ModelSpecifications from "./components/ModelSpecifications";
import ModelGallery from "./components/ModelGallery";
import ModelFloatingCTA from "./components/ModelFloatingCTA";
import LeadForm from "@/shared/LeadForm";

interface PageProps {
  params: { modelo: string };
}

export function generateStaticParams() {
  return AZHARI_MODELS.map((m) => ({ modelo: m.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const model = getModelBySlug(params.modelo);
  if (!model) return {};

  const label = model.tipo === 'PENTHOUSE' ? 'Penthouse' : 'Departamento';
  const title = `${label} ${model.name} | Torre Azhari`;
  const description = `${label} ${model.name} de ${model.surfaceTotal} en Torre Azhari. Diseño contemporáneo y acabados premium en Aguascalientes.`;

  return {
    title,
    description,
    alternates: { canonical: `/proyectos/torre-azhari/${model.slug}` },
    openGraph: { title, description, url: `/proyectos/torre-azhari/${model.slug}` },
  };
}

export default function ModelPage({ params }: PageProps) {
  const model = getModelBySlug(params.modelo);
  if (!model) notFound();

  return (
    <main className="bg-[#1e1e1e]">
      <ModelHero model={model} />
      <ModelSpecifications model={model} />
      <ModelGallery model={model} />
      <div id="contacto">
        <LeadForm />
      </div>
      <ModelFloatingCTA />
    </main>
  );
}
